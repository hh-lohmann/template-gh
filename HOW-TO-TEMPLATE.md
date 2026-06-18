# HOW-TO: Creating a new repo with current template

This repo is a [template repository](#github-docs-creating-a-template-repository) to intialize new GitHub repos.

The repo design targets at creating [npm packages](#npm-docs-about-packages) - to use it for other pursposes delete unnecessary stuff (see below).

This file is meant as a checklist for doing so. You may delete every fulfilled step and after completion delete this file totally. In case you could restore it every time from this template repo on GitHub.


## Create new repo

Choose one of the following:

  * In GitHub Web GUI: Via buttons "New" in repo list or "+" in the upper right corner or directly with URL <https://github.com/new> and choosing "Start with a template"
    * Creates repo on GitHub that can be cloned locally later

  * With GitHub CLI gh

  * With Git: Clone this repo locally and delete .git ... #git-clone-to-new-repo ...
    * To be pushed (after [adjusting](#adjust-new-repo)) to an empty GitHub repo you created on your own


## Adjust new repo

...


-------

...


The template consists of the files

  - _config.yml
    - Settings for rendering on GitHub Pages
    - Do not touch if you do not know exactly what you are doing

  - demos
    - ...

  - LICENSE.txt---MIT
    - for software
    - see below

  - LICENSE.txt----Creative Commons CC-BY 4.0
    - for articles, blog posts, etc.
    - see below

  - .gitignore

  - package.json

  - ISSUES.json
    - TODO / Task Tracking / Planning for creating / maintaining the actual project
    - No fixed entry structure, but always programmatically parsable due to being JSON

  - README.md (this file)

Usage of full template:

  - demos
    - ...project-title... like in README

  - LICENSE.txt:
    - Note: exposing no license may hinder usage
    - Choose appropriate LICENSE.txt---XY
      - Delete other LICENSE.txt--- files
      - Replace "...license-shortname..." placeholder in README.md with XY
      - Rename LICENSE.txt---XY to LICENSE.txt 
    - Replace "...year..." appropriately
    - Replace "...author..." appropriately
      - "...author..." should match with "author.name" in package.json and "...author..." in README.md (see below)
    - Replace "...email..." appropriately
      - "...email..." should match with "author.email" in package.json and "...email..." in README.md (see below)
    - ! Any other changes except of verbatim text may make LICENSE invalid
    - If the given MIT license does not fit: Get alternative from https://choosealicense.com/

  - .gitignore
    - Add files / patterns
    - ! Note that exclusion for privacy (= not exposing sensitive contents to remotes) has always to be defined per case
    - ! Delete predefined files / patterns only if you know what you are doing
      - Note that superfluous entries are less harmful than missing ones

  - package.json
    - Should also be used for "meta information" if no publication for npm is planned
    - "name" entry should match with "...project-name..." in ISSUES.json and in README.md (see below)
    - "description" should match with "...description..." in README.md (see below)
    - Replace "..." placeholders with content or delete the respective entry
      - Replace "...project-name..." with the value you have set for the "name" entry
      - Replace "...repo-owner..." with the GitHub user / organisation that hosts the repo
    - "author.name" should match with "...author..." in LICENSE.txt and "...author..." in README.md (see below)
    - "author.email" should match with "...email..." in LICENSE.txt and "...email..." in README.md (see below)
    - "homepage" is predefined for the GitHub Pages rendering of the actual project since rich documentation often collides with the (sensible) restrictions in GitHub's repo view, so the Pages rendering is ofter the better entrance
    - Adjust defaults for "type" and "exports" if necessary
    - ! Delete predefined entries only if you know what you are doing
      - Note that superfluous entries are less harmful than missing ones

  - ISSUES.json
    - Keep the entry `"i": "ISSUES"` meaning "is an ISSUES files"
    - Replace "...project-name..." for "o" (meaning "ISSUES on") identically to the "name" entry of package.json and "...project-name..." in README.md (see below)
    - Note that this file is meant for development only, you should delete it from "release" branches

  - README.md (this file)
    - See below


Usage of this file as README.md for actual repo:

      > The suggested structure here follows the well established man page schema, see e.g. https://man7.org/linux/man-pages/man7/man-pages.7.html

      > HTML comments starting with "<!--????" (like this one) are tips / infos and may be deleted (other comments may be literal parts of the template)

  - Delete unused sections ("## XY")

  - Replace "...license-shortname..." with the common short name of the chosen license (e.g. "MIT", "CC-BY 4.0")

  - Replace "...repo-owner..." according to package.json

  - Replace "...project-name..." according to package.json and ISSUES.json

  - Replace `[...scope/path...]` placeholders with potential npm "@" scope (e.g. "@your-name/") or GitHub repo owner path (e.g. "your-name/") or delete them

  - Replace placeholders surrounded by "..." with content

  - Replace lines starting with "..." by content or delete them

  - Add sections, change order etc. according to your needs


## References

##### GitHub: New repository
  * GUI for creating a new repository on GitHub
  * <https://github.com/new>

##### GitHub Docs: Creating a template repository
  * <https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository>

##### npm Docs: About packages
  * <https://docs.npmjs.com/about-packages-and-modules#about-packages>