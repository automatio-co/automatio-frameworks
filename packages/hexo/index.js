/* global hexo */
// Hexo loads this file as a script, with `hexo` as a global.
"use strict";

const { pageTag } = require("./lib.js");

hexo.extend.tag.register("automatio_page", pageTag(hexo), { async: true });
