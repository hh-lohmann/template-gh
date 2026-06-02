<!--????

README.md TEMPLATE for GitHub repos

Part of the GitHub repo template https://github.com/hh-lohmann/template-gh

The suggested structure here follows the well established man page schema, see e.g. https://man7.org/linux/man-pages/man7/man-pages.7.html

HTML comments starting with "<!--????" (like this one) are tips / infos and may be deleted.


Usage:

- Delete unused sections ("## XY")

- Replace "..." placeholders, lines starting with them and parts surrounded by them with content or delete them

- "..." placeholders surrounded by "%%" must not be deleted, but always replaced with content

- Add sections, change order etc. according to your needs

-->

# %%TITLE%%

%%SHORT_DESCRIPTION%% <!--???? Same as for "description" in package.json -->

*[...author / contact...](mailto:...@example.com...?subject=...project-name...)*<!--???? Same as for "author" in package.json -->


## Synopsis

... syntax of exposed function(s) / executable(s) and / or short explanation


## Options

... parameters of exposed function(s) / executable(s)


## Exit status /  Return values

... codes / states / data returned by exposed function(s) / executable(s)
<!--???? for normal program termination, compare "Errors" -->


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
See <a aria-description="Release vs. Dev switch = GitHub Pages vs. local file" href="https://hh-lohmann.github.io/...package.../demo.html" onclick="if( location.hostname.replace( /\d/g, '' ).replaceAll( '.', '' ) === '' || location.hostname === 'localhost' ){ this.href='./demo.html'; alert( 'Dev environment detected - switching to local version' ); }">demo.html</a>


## Errors

... thrown errors of exposed function(s) / executable(s)
<!--???? for abnormal program termination, compare "Exit status / Return values" -->


## Caveats

... things that may not work / not work as expected


## Details

... for deeper understanding what the exposed function(s) / executable(s) and / or short explanation does / do


## Installation

Pick for your preferred package manager:

```shell
  npm i ...package-source...
```

```shell
  pnpm i ...package-source...
```

```shell
  yarn add ...package-source...
```

```shell
  bun i ...package-source...
```


## See also

<!--???? Source to refer to in text by GFM Markdown internal links (cf. https://github.github.com/gfm/) -->

### ...authors...: ...title...
  * ...https://the-authors-page.xyz/title...

