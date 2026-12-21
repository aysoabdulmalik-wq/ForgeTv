import AVFoundation
import AVKit
import SwiftUI
import UIKit

struct PlayerScreen: UIViewControllerRepresentable {
    let url: URL

    func makeUIViewController(context: Context) -> AVPlayerViewController {
        let controller = AVPlayerViewController()
        let player = AVPlayer(playerItem: AVPlayerItem(url: url))
        player.actionAtItemEnd = .pause
        controller.player = player
        controller.allowsPictureInPicturePlayback = true
        controller.canStartPictureInPictureAutomaticallyFromInline = false
        controller.entersFullScreenWhenPlaybackBegins = false
        controller.exitsFullScreenWhenPlaybackEnds = true
        configureAudioSession()
        player.play()
        return controller
    }

    func updateUIViewController(_ controller: AVPlayerViewController, context: Context) {}

    static func dismantleUIViewController(_ controller: AVPlayerViewController, coordinator: ()) {
        controller.player?.pause()
        controller.player = nil
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    private func configureAudioSession() {
        do {
            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .moviePlayback)
            try AVAudioSession.sharedInstance().setActive(true)
        } catch {
            // Playback still works without an audio session.
        }
    }
}

struct PlayerSheet: View {
    let playable: Playable
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        ZStack(alignment: .topTrailing) {
            PlayerScreen(url: playable.url)
                .ignoresSafeArea()
            HStack(spacing: 10) {
                ExternalPlayerMenu(url: playable.url)
                Button {
                    dismiss()
                } label: {
                    Image(systemName: "xmark")
                        .font(.headline)
                        .padding(10)
                        .background(.ultraThinMaterial, in: Circle())
                }
            }
            .padding()
        }
        .background(Color.black.ignoresSafeArea())
    }
}

struct ExternalPlayerMenu: View {
    let url: URL
    @Environment(\.openURL) private var openURL

    private func callbackURL(scheme: String, path: String) -> URL? {
        var components = URLComponents()
        components.scheme = scheme
        components.host = "x-callback-url"
        components.path = path
        components.queryItems = [URLQueryItem(name: "url", value: url.absoluteString)]
        return components.url
    }

    var body: some View {
        Menu {
            if let infuse = callbackURL(scheme: "infuse", path: "/play"),
               UIApplication.shared.canOpenURL(infuse) {
                Button("Infuse") { openURL(infuse) }
            }
            if let vlc = callbackURL(scheme: "vlc-x-callback", path: "/stream"),
               UIApplication.shared.canOpenURL(vlc) {
                Button("VLC") { openURL(vlc) }
            }
            ShareLink(item: url) {
                Label("Share stream link", systemImage: "square.and.arrow.up")
            }
        } label: {
            Image(systemName: "play.rectangle.on.rectangle")
                .font(.headline)
                .padding(10)
                .background(.ultraThinMaterial, in: Circle())
        }
    }
}
