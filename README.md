<!--????

TEMPLATE for GitHub repos

Source: https://github.com/hh-lohmann/template-gh

See HOW-TO-TEMPLATE.md in this repo

Version: 0.20.2

-->

# ...project-title...

...description...

*[...author... &lt;...email...&gt;](mailto:...email...?subject=...project-name...)*

<!-- see https://hh-lohmann.github.io/github-readme-pages-switch -->
<p align="center" id="github_readme_pages_switch" style="display:none;">
  <b><i>This page may be displayed more optimal in its
  <a href="https://...repo-owner....github.io/...project-name...">GitHub Pages view</a>
  </i></b>
</p>


## Caution

**... special warning if exposed function(s) / executable(s) may allow / imply risky things like changing or using sensitive settings like credentials**


## Synopsis

<!--???? ! library vs. cli -->

... syntax of exposed function(s) / executable(s) and / or short explanation

<!--???? library, else delete -->
```js
  import { ... } from '...project-name...'
```

<!--???? cli, else delete -->
```shell
  ...project-bin... ...parameters...
```


## Parameters

... parameters of exposed function(s) / executable(s)

### ...parameter...
...parameter-short-description...
  * ...parameter-detail...



## Returns

... codes / states / data returned by exposed function(s) / executable(s)


## Examples

... example calls for exposed function(s) / executable(s)


## Demo

<!--???? Sources and / or interactive demos for use case(s)
    - According to local requirements (dependencies, Node libraries, files):
      - no locals requirements: Directly executable in browser
        - demos_list: sourceBrowser
        - Display: Demo output
        - Buttons: Start Demo, See Code
      - Node libraries, but no dependencies / files: Directly executable with Node / Bun 
        - demos_list: sourceNode
        - Display: Code
        - Buttons: Download Code
      - Dependencies / files: Executable after installation
        - demos_list: sourceInstalled
        - Display: Code
        - Buttons: -
        - Info: Run after installation in package directory with `node ...`
-->

<!-- see https://hh-lohmann.github.io/github-readme-demos-switch -->
<p id="github_readme_demos_switch">
  See <a href="https://...repo-owner....github.io/...project-name.../demos"
  onclick="if( location.hostname.replace( /\d/g, '' ).replaceAll( '.', '' ) === ''
  || location.hostname === 'localhost' ){ this.href='./demos/';
  alert( 'Dev environment detected - switching to local version' ); }"
  >demos</a><span style="display:none;"> on GitHub Pages for this repo</span>
</p>


## Caveats

... things that may not work / not work as expected


## Installation

<!--???? cli, else delete -->
CLIs should be installed systemwide ("global"). Strip off the `-g` parameter to explicitly restrict to a project bounded usage.

<!--???? dev dependencies, else delete -->
Dev dependencies like this should be installed explicitly as such to make it easier for humans and tooling to separate it from production critical / less exchangeable things, so do not dismiss the "-D" switch ("-d" for Bun) just by regarding it as old-school.

Pick for your preferred package manager:

<!--???? add " -g" for cli -->
<!--???? add " -D" for dev dependency -->
```shell
  npm i [...scope/path...]...project-name...
```

<!--???? add " -g" for cli -->
<!--???? add " -D" for dev dependency -->
```shell
  pnpm i [...scope/path...]...project-name...
```

<!--???? add " -g" for cli -->
<!--???? add " -d" for dev dependency -->
```shell
  bun i [...scope/path...]...project-name...
```

<!--???? add " -D" for dev dependency -->
```shell
  # For Yarn you should double check docs for your and / or
  # current Yarn version, newer versions do not treat `i package_name`
  # as an alias for `add ...` and exclude global installations
  yarn add [...scope/path...]...project-name...
```


## Details

... for deeper understanding what the exposed function(s) / executable(s) and / or short explanation does / do


## Tests

  * Code tests to be run with Node.js / Bun available in [Source Code](#source-code)


## Source Code

  * GitHub: <https://github.com/...repo-owner.../...project-name...>


## License

  * ...license-shortname... (see [LICENSE.txt](LICENSE.txt))


<!-- see https://hh-lohmann.github.io/readme-references -->
## References

### ...authors...: ...title...
  * ...short description / contextualization...
  * <...https://url-for-source...>


<!-- see https://hh-lohmann.github.io/html-endspacer -->
<p id="endspacer" data-version="0.2.0" title="Endspacer - helps to align scrolling and positioning link targets | Scroll up to content or click / touch to jump to page top" align="center"><a href="#top"><img alt="Endspacer: './markdown-assets/endspacer.png' missing - see https://hh-lohmann.github.io/html-endspacer" src="./markdown-assets/endspacer.png" height="1000" width="100%"><br>[top]</a></p>
