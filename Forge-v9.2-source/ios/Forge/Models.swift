import Foundation

/// Xtream providers are inconsistent: the same field can arrive as a string,
/// a number or a bool. This decodes any of them into an optional string.
struct FlexString: Decodable, Hashable {
    let value: String?

    init(from decoder: Decoder) throws {
        let container = try decoder.singleValueContainer()
        if (try? container.decodeNil()) == true {
            value = nil
        } else if let string = try? container.decode(String.self) {
            value = string
        } else if let int = try? container.decode(Int.self) {
            value = String(int)
        } else if let double = try? container.decode(Double.self) {
            value = String(Int(double))
        } else if let bool = try? container.decode(Bool.self) {
            value = bool ? "1" : "0"
        } else {
            value = nil
        }
    }

    var text: String { value ?? "" }
    var intValue: Int? { value.flatMap { Int($0) } }
}

struct ProviderConfig: Codable, Equatable {
    var base: String
    var username: String
    var password: String

    var configured: Bool {
        !base.trimmingCharacters(in: .whitespaces).isEmpty
            && !username.isEmpty && !password.isEmpty
    }
}

struct Category: Identifiable, Decodable, Hashable {
    let category_id: FlexString?
    let category_name: String?

    var id: String { category_id?.text ?? category_name ?? "" }
    var name: String { category_name ?? "Other" }
}

struct LiveChannel: Identifiable, Decodable, Hashable {
    let num: FlexString?
    let name: String?
    let stream_id: FlexString?
    let stream_icon: String?
    let category_id: FlexString?

    var id: String { stream_id?.text ?? name ?? "" }
    var title: String { name ?? "Channel" }
    var iconURL: URL? {
        guard let raw = stream_icon, !raw.isEmpty else { return nil }
        return URL(string: raw)
    }
}

struct Series: Identifiable, Decodable, Hashable {
    let name: String?
    let cover: String?
    let series_id: FlexString?
    let category_id: FlexString?
    let plot: String?
    let genre: String?
    let rating: FlexString?
    let releaseDate: String?

    var id: String { series_id?.text ?? name ?? "" }
    var title: String { name ?? "" }
    var coverURL: URL? {
        guard let raw = cover, !raw.isEmpty else { return nil }
        return URL(string: raw)
    }
}

struct Movie: Identifiable, Decodable, Hashable {
    let name: String?
    let stream_icon: String?
    let stream_id: FlexString?
    let category_id: FlexString?
    let container_extension: String?
    let rating: FlexString?
    let plot: String?
    let genre: String?

    var id: String { stream_id?.text ?? name ?? "" }
    var title: String { name ?? "" }
    var posterURL: URL? {
        guard let raw = stream_icon, !raw.isEmpty else { return nil }
        return URL(string: raw)
    }
}

struct EpisodeInfo: Decodable, Hashable {
    let plot: String?
    let duration_secs: FlexString?
    let movie_image: String?
    let rating: FlexString?
}

struct Episode: Identifiable, Decodable, Hashable {
    let episodeId: FlexString?
    let episode_num: FlexString?
    let title: String?
    let season: FlexString?
    let container_extension: String?
    let info: EpisodeInfo?

    enum CodingKeys: String, CodingKey {
        case episodeId = "id"
        case episode_num, title, season, container_extension, info
    }

    var id: String {
        episodeId?.text ?? "\(season?.text ?? "")-\(episode_num?.text ?? "")-\(title ?? "")"
    }
    var label: String {
        let number = episode_num?.text ?? "?"
        let name = title ?? ""
        return name.isEmpty ? "Episode \(number)" : "E\(number) · \(name)"
    }
}

struct SeriesDetail: Decodable, Hashable {
    let name: String?
    let cover: String?
    let plot: String?
    let genre: String?
    let releaseDate: String?
    let rating: FlexString?
    let episode_run_time: FlexString?
}

struct SeriesInfo: Decodable {
    let info: SeriesDetail?
    let episodes: [String: [Episode]]?
}

struct MovieInfo: Decodable, Hashable {
    let name: String?
    let movie_image: String?
    let plot: String?
    let genre: String?
    let releasedate: String?
    let rating: FlexString?
    let duration_secs: FlexString?
}

struct MovieData: Decodable, Hashable {
    let stream_id: FlexString?
    let container_extension: String?
}

struct MovieDetail: Decodable {
    let info: MovieInfo?
    let movie_data: MovieData?
}

struct LoginUser: Decodable {
    let auth: FlexString?
    let status: String?
    let username: String?
}

struct LoginResponse: Decodable {
    let user_info: LoginUser?
}
