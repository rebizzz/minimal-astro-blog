{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  packages = with pkgs; [
    bun
  ];

  LD_LIBRARY_PATH = pkgs.lib.makeLibraryPath [ pkgs.stdenv.cc.cc.lib ];

  shellHook = ''
    export ASTRO_TELEMETRY_DISABLED=1
    echo "Minimal Astro Blog Nix Shell (Bun $(bun --version))"
    echo "Commands:"
    echo "  bun run dev      - Start dev server at http://localhost:4321"
    echo "  bun run build    - Build static site into ./dist"
    echo "  bun run preview  - Preview built ./dist locally"
    echo "  bun run check    - Type-check Astro & TypeScript"
    echo ""
    echo "See GUIDE.md for how to write posts, images, galleries, and videos."
  '';
}
