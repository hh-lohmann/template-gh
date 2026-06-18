// @ts-check

const pkg = require( './package.json' );

console.log(
  `
    #   Releasing > ${pkg.name} < to worktree 00_wt_release-main
    #   Version: > ${pkg.version} <
    #
    #   - ! Nothing will be pushed
    #   - Defined files will be versioned
    #   - Changed defined files are copied to worktree 00_wt_release-main to be
    #     reviewed and pushed there
    #
  `
)

console.log(
  `
    Versioning defined files
  `
)

console.log(
  `
    Copy changed defined files
  `
)

console.log('to come ...');
