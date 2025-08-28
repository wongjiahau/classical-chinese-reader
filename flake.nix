{
  description = "Node.js development environment with pnpm and Biome";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            nodejs_20
            pnpm
            biome
            just
          ];

          shellHook = ''
            echo "Node.js development environment with pnpm and Biome"
            echo "Node version: $(node --version)"
            echo "pnpm version: $(pnpm --version)"
            echo "Biome version: $(biome --version)"
          '';
        };
      });
}