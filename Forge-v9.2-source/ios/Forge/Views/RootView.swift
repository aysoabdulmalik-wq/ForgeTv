import SwiftUI

struct RootView: View {
    @EnvironmentObject private var store: Store

    var body: some View {
        Group {
            if store.hasAccount {
                MainView()
            } else {
                SetupView()
            }
        }
    }
}
