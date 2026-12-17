import Foundation
import Security

enum StudyDistribution {
    #if ALEF_APP_STORE
    static let isAppStore = true
    #elseif DEBUG
    static let isAppStore = ProcessInfo.processInfo.environment["ALEF_TEST_STOREKIT"] == "1"
    #else
    static let isAppStore = false
    #endif
}

enum StudyOpenRouterModel: String, CaseIterable, Identifiable {
    static let preferenceKey = "alef.device.aiOpenRouterModel"

    case whisper = "openai/whisper-large-v3"
    case microsoft = "microsoft/mai-transcribe-2"
    case elevenLabs = "elevenlabs/scribe-v2"
    case deepgram = "deepgram/nova-3"

    var id: Self { self }

    var title: String {
        switch self {
        case .whisper: "Whisper Large V3"
        case .microsoft: "Microsoft MAI-Transcribe 2"
        case .elevenLabs: "ElevenLabs Scribe v2"
        case .deepgram: "Deepgram Nova-3"
        }
    }
}

enum StudyAIProvider: String, CaseIterable, Identifiable {
    case openAI = "OpenAI"
    case openRouter = "OpenRouter"
    case aliyun = "Aliyun"

    var id: Self { self }

    var title: String {
        switch self {
        case .openAI: "OpenAI"
        case .openRouter: "OpenRouter"
        case .aliyun: studyL10n("阿里云 · 希伯来语")
        }
    }

    func model(openRouter: StudyOpenRouterModel) -> String? {
        switch self {
        case .openAI: "gpt-4o-mini-transcribe"
        case .openRouter: openRouter.rawValue
        case .aliyun: nil
        }
    }

    func endpoint(gateway: String) throws -> URL {
        switch self {
        case .openAI: return URL(string: "https://api.openai.com/v1/audio/transcriptions")!
        case .openRouter: return URL(string: "https://openrouter.ai/api/v1/audio/transcriptions")!
        case .aliyun:
            let text = gateway.trimmingCharacters(in: .whitespacesAndNewlines)
            guard let components = URLComponents(string: text), components.scheme?.lowercased() == "https",
                  let host = components.host, !host.isEmpty,
                  components.user == nil, components.password == nil,
                  components.query == nil, components.fragment == nil,
                  let url = components.url else { throw StudyAIError.invalidGateway }
            return url
        }
    }
}

enum StudyAIKeychain {
    static let enabledKey = "alef.device.aiEnabled"
    static let gatewayKey = "alef.device.aiAliyunGateway"
    static let providerKey = "alef.device.aiProvider"
    static let revisionKey = "alef.device.aiSettingsRevision"

    private static func query(for provider: StudyAIProvider) -> [String: Any] {
        [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: "com.xxm666.alef.ai",
            kSecAttrAccount as String: provider.rawValue,
            kSecAttrSynchronizable as String: false
        ]
    }

    static func read(for provider: StudyAIProvider) throws -> String? {
        var lookup = query(for: provider)
        lookup[kSecReturnData as String] = true
        lookup[kSecMatchLimit as String] = kSecMatchLimitOne
        var item: CFTypeRef?
        let status = SecItemCopyMatching(lookup as CFDictionary, &item)
        if status == errSecItemNotFound { return nil }
        guard status == errSecSuccess, let data = item as? Data,
              let key = String(data: data, encoding: .utf8) else { throw StudyAIError.storage }
        return key
    }

    static func save(_ value: String, for provider: StudyAIProvider) throws {
        let query = query(for: provider)
        let key = value.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !key.isEmpty, key.utf8.allSatisfy({ (33...126).contains($0) }) else {
            throw StudyAIError.invalidKey
        }

        let update: [String: Any] = [kSecValueData as String: Data(key.utf8)]
        let status = SecItemUpdate(query as CFDictionary, update as CFDictionary)
        if status == errSecItemNotFound {
            var item = query.merging(update) { _, value in value }
            item[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
            guard SecItemAdd(item as CFDictionary, nil) == errSecSuccess else { throw StudyAIError.storage }
        } else if status != errSecSuccess {
            throw StudyAIError.storage
        }
    }

    static func remove(for provider: StudyAIProvider) throws {
        let status = SecItemDelete(query(for: provider) as CFDictionary)
        guard status == errSecSuccess || status == errSecItemNotFound else { throw StudyAIError.storage }
    }
}

enum StudyAIError: LocalizedError {
    case unavailable
    case storage, invalidKey, noKey, invalidGateway, invalidRecording, unauthorized, quota
    case requestFailed, noSpeech, timedOut, offline, serviceNotFound

    var errorDescription: String? {
        switch self {
        case .unavailable: studyL10n("此版本仅支持设备上的跟读对比。")
        case .storage: studyL10n("无法访问本机钥匙串，请解锁设备后重试。")
        case .invalidKey: studyL10n("请输入完整的 API 密钥，密钥中不能包含空格或换行。")
        case .noKey: studyL10n("请先到「我的 → AI 功能」保存此服务的密钥。")
        case .invalidGateway: studyL10n("请输入有效的 HTTPS 阿里云测试网关地址。")
        case .timedOut: studyL10n("识别服务响应超时，请稍后重试。")
        case .offline: studyL10n("当前网络无法连接识别服务，请检查网络后重试。")
        case .serviceNotFound: studyL10n("找不到服务或模型，请检查服务地址和模型设置。")
        case .invalidRecording: studyL10n("无法读取这次录音，请重录后再试。")
        case .unauthorized: studyL10n("识别服务拒绝了请求，请检查 API 密钥和项目权限。")
        case .quota: studyL10n("识别服务已达到请求频率或用量上限，请检查账户用量后重试。")
        case .requestFailed: studyL10n("暂时无法连接或完成识别，请稍后重试。")
        case .noSpeech: studyL10n("没有识别到可对照的希伯来语，请清楚地读一遍再试。")
        }
    }
}

struct StudyAITranscriptToken: Identifiable, Equatable, Sendable {
    enum Status: Equatable, Sendable {
        case matched, missing, extra
    }

    let id: Int
    let text: String
    let status: Status
}

struct StudyAITranscript: Sendable {
    let text: String
    let missingWords: [String]
    let extraWords: [String]
    let expectedTokens: [StudyAITranscriptToken]
    let recognizedTokens: [StudyAITranscriptToken]
    let expectedWordCount: Int
    let matchedWordCount: Int

    var isExactMatch: Bool {
        missingWords.isEmpty && extraWords.isEmpty
    }

    /// Symmetric word-level F1 accuracy (0...100) comparing recognized words against expected words.
    var wordAccuracyScore: Int {
        let recognizedWordCount = matchedWordCount + extraWords.count
        let denominator = expectedWordCount + recognizedWordCount
        guard denominator > 0 else { return 0 }
        return max(0, min(100, Int((200.0 * Double(matchedWordCount) / Double(denominator)).rounded())))
    }

    /// Combines AI word-level pronunciation accuracy (80%) with speech rhythm similarity (20%)
    /// so accurate clear articulation is never penalized by a slightly slower learner pace,
    /// while garbled speech at matching duration cannot score artificially high.
    func combinedScore(rhythmScore: Int) -> Int {
        let clampedRhythm = max(0, min(100, rhythmScore))
        let blended = 0.80 * Double(wordAccuracyScore) + 0.20 * Double(clampedRhythm)
        return max(0, min(100, Int(blended.rounded())))
    }

    private struct ComparisonWord {
        let text: String
        var alternatives: Set<String> = []
    }

    init(text: String, expected: String, acceptedSpellings: [String] = []) throws {
        let recognizedChunks = Self.tokenizeDisplay(text)
        let recognized = recognizedChunks.flatMap(\.normalized)
        guard recognized.contains(where: { $0.unicodeScalars.contains { (0x05D0...0x05EA).contains($0.value) } }) else {
            throw StudyAIError.noSpeech
        }
        let expectedChunks = Self.tokenizeDisplay(expected)
        let expectedWords = expectedChunks.flatMap(\.normalized)

        self.text = text
        // Keep ambiguous spellings local to this prompt and this word position.
        // A whole-phrase alternative with different token boundaries is valid
        // only if it matches in full.
        let alternatives = acceptedSpellings.map { Self.words(in: $0) }
        let aligned = alternatives.filter { $0.count == expectedWords.count }
        let reference = expectedWords.enumerated().map { index, word in
            ComparisonWord(text: word, alternatives: Set(aligned.map { $0[index] }))
        }
        let spoken = alternatives.contains(recognized) ? expectedWords : recognized
        let difference = spoken.map { ComparisonWord(text: $0) }.difference(from: reference) { lhs, rhs in
            lhs.alternatives.contains(rhs.text) || rhs.alternatives.contains(lhs.text)
                || Self.wordsMatch(lhs.text, rhs.text)
        }
        var removedExpectedOffsets: Set<Int> = []
        var missing: [String] = []
        for change in difference.removals.reversed() {
            if case let .remove(offset, word, _) = change {
                removedExpectedOffsets.insert(offset)
                missing.append(word.text)
            }
        }
        var insertedRecognizedOffsets: Set<Int> = []
        var extra: [String] = []
        for change in difference.insertions {
            if case let .insert(offset, word, _) = change {
                insertedRecognizedOffsets.insert(offset)
                extra.append(word.text)
            }
        }
        missingWords = missing
        extraWords = extra
        expectedWordCount = expectedWords.count
        matchedWordCount = max(0, expectedWords.count - removedExpectedOffsets.count)

        expectedTokens = expectedChunks.enumerated().map { index, chunk in
            let isMissing = !chunk.wordIndices.isEmpty &&
                chunk.wordIndices.contains { removedExpectedOffsets.contains($0) }
            return StudyAITranscriptToken(id: index, text: chunk.display, status: isMissing ? .missing : .matched)
        }
        recognizedTokens = recognizedChunks.enumerated().map { index, chunk in
            let isExtra = !chunk.wordIndices.isEmpty &&
                chunk.wordIndices.contains { insertedRecognizedOffsets.contains($0) }
            return StudyAITranscriptToken(id: index, text: chunk.display, status: isExtra ? .extra : .matched)
        }
    }

    private struct DisplayChunk {
        let display: String
        let normalized: [String]
        let wordIndices: Range<Int>
    }

    private static func tokenizeDisplay(_ text: String) -> [DisplayChunk] {
        var chunks: [DisplayChunk] = []
        var cursor = 0
        for part in text.split(whereSeparator: \.isWhitespace) {
            let display = String(part)
            let normalized = words(in: display)
            let range = cursor..<(cursor + normalized.count)
            cursor += normalized.count
            chunks.append(DisplayChunk(display: display, normalized: normalized, wordIndices: range))
        }
        return chunks
    }

    private static func words(in text: String) -> [String] {
        // Niqqud and cantillation mark pronunciation but do not affect word matching.
        let scalars = text.decomposedStringWithCanonicalMapping.lowercased().unicodeScalars.filter {
            $0.properties.generalCategory != .nonspacingMark
        }
        return scalars.split { !CharacterSet.alphanumerics.contains($0) }.map {
            String(String.UnicodeScalarView($0))
        }
    }

    // Only accept spellings recorded for the same word. A similar consonant
    // skeleton alone can turn different words (הוא / היא) into a perfect match.
    private static let spellingVariants: [String: Set<String>] = {
        struct Vocabulary: Decodable {
            struct Word: Decodable {
                let hebrew: String
                let hebrewUnpointed: String
                let alternateSpellings: [String]?
            }
            let words: [Word]
        }
        guard let url = Bundle.main.url(forResource: "content", withExtension: "json", subdirectory: "StudyAssets"),
              let data = try? Data(contentsOf: url),
              let vocabulary = try? JSONDecoder().decode(Vocabulary.self, from: data) else { return [:] }

        var owners: [String: Set<String>] = [:]
        for word in vocabulary.words {
            let standard = words(in: word.hebrewUnpointed)
            guard standard.count == 1 else { continue }
            for spelling in [word.hebrew, word.hebrewUnpointed] + (word.alternateSpellings ?? []) {
                let tokens = words(in: spelling)
                if tokens.count == 1 { owners[tokens[0], default: []].insert(standard[0]) }
            }
        }
        return owners
    }()

    private static func wordsMatch(_ lhs: String, _ rhs: String) -> Bool {
        if lhs == rhs { return true }
        func sameEntry(_ a: String, _ b: String) -> Bool {
            guard let first = spellingVariants[a], first.count == 1 else { return false }
            return first == spellingVariants[b]
        }
        if sameEntry(lhs, rhs) { return true }
        // A shared article or preposition may be attached to a known variant.
        guard let prefix = lhs.first, prefix == rhs.first, "הובכלמש".contains(prefix),
              spellingVariants[lhs] == nil, spellingVariants[rhs] == nil else { return false }
        return sameEntry(String(lhs.dropFirst()), String(rhs.dropFirst()))
    }
}

enum StudyAITranscription {
    private struct Response: Decodable {
        let text: String
    }

    // The authorization header is sent only to the fixed API endpoint.
    private final class NoRedirect: NSObject, URLSessionTaskDelegate {
        func urlSession(_ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
                        newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void) {
            completionHandler(nil)
        }
    }

    static func analyze(recording: URL, expected: String, acceptedSpellings: [String] = [], provider: StudyAIProvider,
                        openRouterModel: StudyOpenRouterModel, gateway: String) async throws -> StudyAITranscript {
        #if ALEF_APP_STORE
        throw StudyAIError.unavailable
        #else
        let endpoint = try provider.endpoint(gateway: gateway)
        guard let key = try StudyAIKeychain.read(for: provider) else { throw StudyAIError.noKey }
        guard let size = try? recording.resourceValues(forKeys: [.fileSizeKey]).fileSize,
              size > 0, size <= 5_000_000,
              let data = try? Data(contentsOf: recording) else { throw StudyAIError.invalidRecording }
        try Task.checkCancellation()

        var request = URLRequest(url: endpoint, timeoutInterval: 55)
        request.httpMethod = "POST"
        request.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        let body: Data
        if let model = provider.model(openRouter: openRouterModel) {
            let boundary = UUID().uuidString
            request.setValue("multipart/form-data; boundary=\(boundary)", forHTTPHeaderField: "Content-Type")
            body = multipart(audio: data, model: model, boundary: boundary)
        } else {
            request.setValue("audio/mp4", forHTTPHeaderField: "Content-Type")
            body = data
        }

        let configuration = URLSessionConfiguration.ephemeral
        configuration.timeoutIntervalForResource = 60
        let session = URLSession(configuration: configuration, delegate: NoRedirect(), delegateQueue: nil)
        defer { session.finishTasksAndInvalidate() }
        let result: (Data, URLResponse)
        do {
            result = try await session.upload(for: request, from: body)
        } catch let error as URLError {
            switch error.code {
            case .timedOut: throw StudyAIError.timedOut
            case .notConnectedToInternet, .networkConnectionLost, .cannotFindHost, .cannotConnectToHost, .dnsLookupFailed:
                throw StudyAIError.offline
            default: throw error
            }
        }
        let (responseData, response) = result
        switch (response as? HTTPURLResponse)?.statusCode {
        case 200:
            guard let decoded = try? JSONDecoder().decode(Response.self, from: responseData) else {
                throw StudyAIError.requestFailed
            }
            return try StudyAITranscript(text: decoded.text, expected: expected, acceptedSpellings: acceptedSpellings)
        case 401, 403: throw StudyAIError.unauthorized
        case 404: throw StudyAIError.serviceNotFound
        case 422 where provider == .aliyun: throw StudyAIError.noSpeech
        case 429: throw StudyAIError.quota
        case 504 where provider == .aliyun: throw StudyAIError.timedOut
        default: throw StudyAIError.requestFailed
        }
        #endif
    }
    static func multipart(audio: Data, model: String, boundary: String) -> Data {
        var body = Data()
        for (name, value) in [("model", model), ("language", "he"), ("response_format", "json")] {
            body.append(Data("--\(boundary)\r\nContent-Disposition: form-data; name=\"\(name)\"\r\n\r\n\(value)\r\n".utf8))
        }
        body.append(Data("--\(boundary)\r\nContent-Disposition: form-data; name=\"file\"; filename=\"recording.m4a\"\r\nContent-Type: audio/mp4\r\n\r\n".utf8))
        body.append(audio)
        body.append(Data("\r\n--\(boundary)--\r\n".utf8))
        return body
    }

}
