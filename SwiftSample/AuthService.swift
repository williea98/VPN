import Auth0
import Combine

class AuthService: ObservableObject {
    @Published var isAuthenticated = false
    @Published var userProfile: UserInfo?
    private var credentials: Credentials?
    private var cancellables = Set<AnyCancellable>()

    func login() {
        Auth0
            .webAuth()
            .scope("openid profile email")
            .start { result in
                switch result {
                case .success(let credentials):
                    self.credentials = credentials
                    self.isAuthenticated = true
                    self.fetchProfile()
                case .failure(let error):
                    print("Auth0 login failed: \(error)")
                }
            }
    }

    func logout() {
        Auth0
            .webAuth()
            .clearSession { result in
                switch result {
                case .success:
                    self.credentials = nil
                    self.isAuthenticated = false
                    self.userProfile = nil
                case .failure(let error):
                    print("Auth0 logout failed: \(error)")
                }
            }
    }

    private func fetchProfile() {
        guard let accessToken = credentials?.accessToken else { return }
        Auth0
            .authentication()
            .userInfo(withAccessToken: accessToken)
            .start { result in
                switch result {
                case .success(let profile):
                    self.userProfile = profile
                case .failure(let error):
                    print("Failed to fetch user profile: \(error)")
                }
            }
    }
}
