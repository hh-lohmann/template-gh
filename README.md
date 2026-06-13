<!--????

TEMPLATE for GitHub repos

Source: https://github.com/hh-lohmann/template-gh

See HOW-TO-TEMPLATE.md in this repo

-->

# ...project-title...

...description...

*[...author... &lt;...email...&gt;](mailto:...email...?subject=...project-name...)*

<!--????
  Switch to Pages version for better UI
  - Styles are respected in Pages view, but ignored in repo, so this is only visible in repo view
  - Delete if irrelevant
-->
<p align="center" aria-description="Hint on GitHub repo view to switch to GitHub Pages view" style="display:none;">
  <b><i>This page may be displayed less optimal in repo view - you may switch to <a href="https://...repo-owner....github.io/...project-name.../">the GitHub Pages view</a> instead</i></b>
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


## Returns

... codes / states / data returned by exposed function(s) / executable(s)


## Examples

... example calls for exposed function(s) / executable(s)


## Demo

<!--???? Interactive use case(s) for exposed function(s) / executable(s) -->

<!-- ! HTML demo: dev vs. release switch
  * GitHub repo view does not render HTML, so a GitHub Pages view is linked
    * NB: GitHub Pages allows to maintain a single instance of the HTML demo file in the repo
  * In dev a GitHub Pages view would require a Pages build for any change to check instead of live reloading, so JavaScript is utilized here to detect a dev environment and reroute the link to the local repo instance
    * NB: JavaScript is stripped off in GitHub repo view
    * "dev environment" is defined by using "localhost" or a numerical ID as hostname
      * NB RegEx: `.replace( /\d/g, '' ).replaceAll( '.', '' )` instead of `location.hostname.replace( /[\d\.]/g, '' )` to avoid `[]` which may mislead Markdown parsers to read it as link syntax
  * Unfortunately GitHub repo view displays "<script>" tags and their contents as literal content (for security), so the JavaScript here has to be pressed into an "onclick"
-->
See <a aria-description="Release vs. Dev switch = GitHub Pages vs. local file" href="https://...repo-owner....github.io/...project-name.../demo.html" onclick="if( location.hostname.replace( /\d/g, '' ).replaceAll( '.', '' ) === '' || location.hostname === 'localhost' ){ this.href='./demo.html'; alert( 'Dev environment detected - switching to local version' ); }">demo.html</a>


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


## References

<!--???? Sources to refer to in text by GFM Markdown internal links (cf. https://github.github.com/gfm/) -->

<!--???? IMPORTANT: the "<" / ">" around URLs are the Markdown markup for clickable links, deleting them may lead to simple text strings (depending on the Markdown interpreter) -->

### ...authors...: ...title...
  * ...info-about-source...
  * <...https://url-for-source...>
