###### %%INTENT%%

<!--???? Derived from template ... (see there for initial values) -->
<!--???? HTML comments starting with "<!--????" (like the one here) are infos on things  to be inserted / replaced / deleted and may be deleted -->
<!--???? Terms in capital letters and surrounded by "%%" have to be replaced by content -->
<!--???? HTML comments starting with "<!--!!!!" and "..." placeholders have to be replaced by content or deleted -->
<!--???? Unused sections have to be deleted -->


# %%TITLE%%

%%SHORT_DESCRIPTION%% <!--???? = "description" in package.json -->


## Synopsis

...


## Options

...


## Exit status

...


## Return value

...


## Examples

...


## Demo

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

...


## Caveats

...


## Description

...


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

### ...authors...: ...title...
  * https://the-authors-page.xyz/title

