# HOW-TO: Creating a new repo with current template

This repo is a [template repository](#github-docs-creating-a-template-repository) to intialize new GitHub repos.

The repo design targets at creating [npm packages](#npm-docs-about-packages) and setting up GitHub Pages for it - to use it for other pursposes delete unnecessary stuff (see below).

This file is meant as a checklist for doing so. You may delete every fulfilled step and after completion delete this file totally. In case you could restore it every time from this template repo on GitHub.


## Create new repo

Choose one of the following:

  * In GitHub Web GUI: Via buttons "New" in repo list or "+" in the upper right corner or directly with URL <https://github.com/new> and choosing "Start with a template"
    * Creates repo on GitHub that can be cloned locally later
    * Branch and remote name by GitHub defaults

  * With GitHub CLI [gh's repo create](#github-gh-cli-repo-create):
    ```shell
      gh repo create "name" "--private" | "--public" -p https://github.com/hh-lohmann/template-gh
    ```
    * Creates repo on GitHub that can be cloned locally later
    * With `--clone` automated cloning after creation
    * Branch and remote name by GitHub defaults

  * With npm package [git-clone-to-new-repo](#npm-package-git-clone-to-new-repo)
    * Creates local repo to be pushed (after [adjusting](#adjust-new-repo)) to an empty GitHub repo you created on your own
    * Branch and remote name by your choice

  * With pure Git: Clone this repo locally and delete .git
    * To be pushed (after [adjusting](#adjust-new-repo)) to an empty GitHub repo you created on your own


## Files in template

  * _config.yml
    * Settings for rendering on GitHub Pages
    * Do not touch if you do not know exactly what you are doing

  * .gitignore
    * Do not touch if you do not know exactly what you are doing
    * You may remove / comment out the line for files containing the key phrase "testo." that are regarded as ad hoc test files that should not go into the Git history

  * demos
    * Copy of [js-demos-scaffold-gh-pages](#npm-package-js-demos-scaffold-gh-pages)
    * See local [scaffold README](./demos/00____README____.md)

  * index.js
    * Placeholder for an npm package index.js connected to a `types.d.ts` via Typescript JSDoc and `// @ts-check

  * ISSUES.json
    * TODO / Task Tracking / Planning for creating / maintaining the actual project
    * No fixed entry structure, but always programmatically parsable due to being JSON
      * Suggested are entries at the end for "References" and "__REROUTE", the latter for entries linking old versions of changed names / identifiers to their new ones

  * LICENSE.txt---*
    * LICENSE.txt files to apply for the repo's content / purpose
    * Details see below
    * Available variants:
      * LICENSE.txt---MIT
        * for software: MIT
      * LICENSE.txt---CC-BY-4.0
        * for articles, blog posts, etc.: Creative Commons CC-BY 4.0

  * markdown-assets
    * Assets for displaying Markdown, here: README.md
    * Can be used for future assets
    * Contains the endspacer.png for the [Endspacer](#endspacer-adjust-scrolling-and-focusing) utilized in README.md
    * Do not touch if you do not know exactly what you are doing

  * package.json
    * Settings for npm project

  * README.md (this file)

  * tests
    * Folder to host tests for an npm software package
    * ...@:TODO create folder and at least dummy content

  * types.d.ts
    * Typescript types for index.js (see above)


## Adjust new repo

  * **Over all files before anything else**: replace placeholders
    * intent: `...intent...` by intent for / category of project
      * e.g.: `npm package`, `JavaScript function`, `PHP script`, `Log`, `Concept`, `Memo`
    * year: `...year...` by current year (or whatever fits)
      * e.g.: `2024`
    * author: `...author...` by your name (or whatever fits)
      * e.g.: `Joe Doe`
    * email: `...email...` by your address (or whatever fits)
      * e.g.: `joe.doe@example.com`
    * project-name: `...project-name...` with the name of your project
      * e.g.: `my-fantastic-project`
      * Typically the same as "repo-name"
      * For npm packages the package name
        * ! Must be a valid npm [package name](#npm-docs-package-name)
    * repo-name: `...repo-name...` with the name of the repo holding your project
      * Typically the same as "project-name"
    * description: `...description...` with a one-line description for your project
      * Must be suitable to be used in the [npm package registry](#npm-docs-registry)
      * e.g.: `Doing fantastic things, without necessity to hussle with planning`
    * version: `...version...` by a valid [npm package version](#npm-docs-package-version)
      * e.g.: `5.0.23`
    * repo-owner: `...repo-owner...` with the GitHub user / organisation that hosts the repo
      * e.g.: `joe-doe`
    * project-title: `...project-title...` with an informal descriptive title for your project
      * ! Not to confuse with "project-name"
      * May be identical to or a variant of
        * project-name: `...project-name...`
          * e.g. a not-npm compliant but more reader friendly version
          * e.g. esp. for npm packages name of main export in camelCase
        * description: `...description...` (if fitting)
          * e.g.: `Approach fantastic things without losing time for planning`

  * Delete over all files all lines beginning with `>>>>>>>>>>`
    * => RegExp `^>>>>>>>>>>[^\n]*\n`
    * NB: Such lines should exist only in README.md, but "over all files" may be more convenient

  * _config.yml
    * Do not touch if you do not know exactly what you are doing

  * .gitignore
    * Add files / patterns
    * ! Note that exclusion for privacy (= not exposing sensitive contents to remotes) has always to be defined per case
    * ! Delete predefined files / patterns only if you know what you are doing
      * Note that superfluous entries are less harmful than missing ones

  * demos
    * Create demos as described in local [scaffold README](./demos/00____README____.md)  for [js-demos-scaffold-gh-pages](#npm-package-js-demos-scaffold-gh-pages)

  * ISSUES.json
    * Keep the entry `"i": "ISSUES"` meaning "is an ISSUES files"
    * Note that this file is meant for development only, you should delete it from "release" branches

  * LICENSE.txt:
    * Note: exposing no license may hinder usage
    * Choose appropriate LICENSE.txt---XY
      * If the given options do not fit: Get alternative from https://choosealicense.com/
      * Delete other LICENSE.txt--* files
      * Over all files: replace placeholder `...license-shortname...` with XY
      * Rename LICENSE.txt---XY to LICENSE.txt
    * ! Any other changes except of verbatim text may make LICENSE invalid

  * package.json
    * Should also be used for "meta information" if no publication for npm is planned
    * "homepage" is predefined for the GitHub Pages rendering of the actual repo since rich documentation often collides with the (sensible) restrictions in GitHub's repo view, so the Pages rendering is ofter the better entrance
    * Adjust defaults if necessary
    * ! Delete predefined entries only if you know what you are doing
      * Note that superfluous entries are less harmful than missing ones

  * README.md
    > The suggested structure here follows the well established [conventions man pages](#man-pages-conventions-for-writing-linux-man-pages)
    * Delete unused sections ("## XY")
    * Replace `[...repo-owner......scope/path...]` placeholders with potential npm "@" scope (e.g. "@your-name/") or GitHub repo owner path (e.g. "your-name/") or delete them
    * Replace placeholders surrounded by `...` with content
    * Replace lines starting with `...` by content or delete them
    * Add sections, change order etc. according to your needs

  * markdown-assets
    * Do not touch if you do not know exactly what you are doing


## References

### Endspacer: Adjust scrolling and focusing
  * Endspacer: Adjust scrolling and focusing internal link targets by functional space at the end of an HTML document
  * <https://hh-lohmann.github.io/html-endspacer/>

### GitHub: New repository
  * GUI for creating a new repository on GitHub
  * <https://github.com/new>

### GitHub Docs: Creating a template repository
  * <https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository>

### GitHub gh CLI: repo create
  * <https://cli.github.com/manual/gh_repo_create>

### man-pages: Conventions for writing Linux man pages
  * <https://man7.org/linux/man-pages/man7/man-pages.7.html>

### npm Docs: About packages
  * <https://docs.npmjs.com/about-packages-and-modules#about-packages>

### npm Docs: Package name
  * <https://docs.npmjs.com/cli/v11/configuring-npm/package-json#name>

### npm Docs: Package version
  * <https://docs.npmjs.com/cli/v8/configuring-npm/package-json#version>

### npm Docs: Registry
  * <https://docs.npmjs.com/cli/v8/using-npm/registry>

### npm package: git-clone-to-new-repo
  * Clone Git repo to new one with no connections to the original
  * <https://hh-lohmann.github.io/git-clone-to-new-repo/>

### npm package: js-demos-scaffold-gh-pages
  * <https://hh-lohmann.github.io/js-demos-scaffold-gh-pages/>


<!-- see https://hh-lohmann.github.io/html-endspacer -->
<p id="endspacer" data-version="0.2.0" title="Endspacer - helps to align scrolling and positioning link targets | Scroll up to content or click / touch to jump to page top" align="center"><a href="#top"><img alt="Endspacer: './markdown-assets/endspacer.png' missing - see https://hh-lohmann.github.io/html-endspacer" src="./markdown-assets/endspacer.png" height="1000" width="100%"><br>[top]</a></p>
