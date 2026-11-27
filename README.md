>>>>>>>>>> # TEMPLATE for GitHub repos
>>>>>>>>>>
>>>>>>>>>> ***This is a [template repository](./HOW-TO-TEMPLATE.md#github-docs-creating-a-template-repository) to intialize new GitHub repos***
>>>>>>>>>>
>>>>>>>>>> ***See [HOW-TO](./HOW-TO-TEMPLATE.md) for details and usage***
>>>>>>>>>>
>>>>>>>>>> <img alt="spacer" src="./markdown-assets/endspacer.png" height="1000" width="100%">
>>>>>>>>>>
>>>>>>>>>> (delete everything from beginning up to next line)


<!--????

TEMPLATE for GitHub repos

Source: https://github.com/hh-lohmann/template-gh

See HOW-TO-TEMPLATE.md in this repo

Version: 0.20.2

-->

###### ...intent...

# ...project-title...

...description...

*[...author... &lt;...email...&gt;](mailto:...email...?subject=...project-name...)*

<!-- see https://hh-lohmann.github.io/github-readme-pages-switch -->
<p align="center" id="github_readme_pages_switch" style="display:none;">
  <b><i>This page may be displayed more optimal in its
  <a href="https://...repo-owner....github.io/...repo-name...">GitHub Pages view</a>
  </i></b>
</p>


## Caution

**... special warning if exposed function(s) / executable(s) may allow / imply risky things like changing or using sensitive settings like credentials**


## Changelog

<!-- to be filled by e.g. commits-to-changelog <https://npmjs.com/commits-to-changelog> (this line will be replaced by content) -->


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

... => parallel to or instead of [Settings](#settings)

... parameters of exposed function(s) / executable(s)

### ...parameter...
...parameter-short-description...
  * ...parameter-detail...



## Settings

... => parallel to or instead of [Parameters](#parameters)

... settings for exposed function(s) / executable(s)

... settings file: e.g. package.json / dedicated file

```json
// package.json
{
  "version": "...",
  "...project-name...": {
    "...setting-name...": "...",
    "...setting-name...": ...
  },
  "dependencies": {
    "...": "..."
  }
}
```


### Possible Settings

#### ...setting-name...
<!--???? setting-type = string etc. -->
...setting-type...: ...setting-description...
  * Default: ...setting-default...
  * ...setting-detail...



## Returns

... codes / states / data returned by exposed function(s) / executable(s)


## Examples

... example calls for exposed function(s) / executable(s)


## Demo

<!--???? See https://hh-lohmann.github.io/js-demos-scaffold-gh-pages/ -->

<!-- see https://hh-lohmann.github.io/github-readme-demos-switch -->
<p id="github_readme_demos_switch">
  See <a href="https://...repo-owner....github.io/...repo-name.../demos" onclick="if(location.hostname.replace(/\d/g,'').replaceAll('.','')===''||location.hostname==='localhost'){this.href='./demos/';alert('Dev environment detected - switching to local version');}">demos</a><span style="display:none;"> on GitHub Pages for this repo</span>
</p>

## Caveats

... things that may not work / not work as expected


## Requirements / Dependencies

<!--????
  Short note on possible requirements / dependencies: why, which, (no) impact, (no) risks
    * => avoid execution troubles in advance
    * => make things transparent to avoid users being scared off by number / size / kind of dependencies
    * link to [Referferences](#refeferences) for details
-->

* OS: ...Linux... ...linux-version... / ...Mac... ...mac-version... / ...Windows... ...windows-version...
* Node ...node-version... / Bun ...bun-version... / Deno ...deno-version... / Browser ...browser-name-version...
* npm packages *(will be installed together with current package, with pnpm only if missing)*
  * [...name...](...#reference...): ...dependency-description...
* Installed system software / tools
  * [...e.g. Git...](...#reference...) ...git-version...: ...dependency-description...



## Installation

<!--???? cli, else delete -->
CLIs should be installed systemwide ("global"). Strip off the `-g` parameter to explicitly restrict to a repo bounded usage.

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

  * GitHub: <https://github.com/...repo-owner.../...repo-name...>


## Prior Work

<!--???? Used / forked code / contents from others / how and why ... -->


## License

  * ...license-shortname... (see [LICENSE.txt](LICENSE.txt))


<!-- see https://hh-lohmann.github.io/readme-references -->
## References

### ...authors...: ...title...
  * ...short description / contextualization...
  * <...https://url-for-source...>


<!-- see https://hh-lohmann.github.io/html-endspacer -->
<p id="endspacer" data-version="0.2.0" title="Endspacer - helps to align scrolling and positioning link targets | Scroll up to content or click / touch to jump to page top" align="center"><a href="#top"><img alt="Endspacer: './markdown-assets/endspacer.png' missing - see https://hh-lohmann.github.io/html-endspacer" src="./markdown-assets/endspacer.png" height="1000" width="100%"><br>[top]</a></p>
