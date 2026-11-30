cask "mactv-custom" do
  version "0.5.0"
  sha256 "c9b93a35c0dd48c0ea1f531e4ea64297599fa3c368b2fc772db0e0bf6a6ebb83"

  url "https://github.com/Cocomong98/MacTV-Custom/releases/download/v#{version}/CouchDial-#{version}.dmg"
  name "CouchDial"
  desc "MacBook streaming app with an iPhone remote"
  homepage "https://github.com/Cocomong98/MacTV-Custom"

  depends_on macos: :sonoma

  app "MacTV Custom.app"

  uninstall quit: "local.couch.tv.custom"
end
