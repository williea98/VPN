import SwiftUI

struct MainView: View {
    var body: some View {
        VStack(spacing: 24) {
            Text("Auth0 Swift Sample")
                .font(.largeTitle)
                .fontWeight(.bold)
            Text("Welcome! This is a SwiftUI sample integrating Auth0.swift.")
                .multilineTextAlignment(.center)
                .foregroundColor(.secondary)
            Button("Login with Auth0") {
                // TODO: Add Auth0 login logic here
            }
            .buttonStyle(PrimaryButtonStyle())
        }
        .padding()
    }
}

struct MainView_Previews: PreviewProvider {
    static var previews: some View {
        MainView()
    }
}
