import { load } from "js-yaml";
import MarkdownIt from "markdown-it";

export default function (config) {
  const markdown = new MarkdownIt({ html: true, typographer: true });
  config.setLibrary("md", markdown);
  config.addFilter("markdownInline", text => markdown.renderInline(text || ""));
  config.addDataExtension("yml", text => load(text));
  config.addGlobalData("site.url", process.env.SITE_URL || "http://127.0.0.1:4047");
  config.ignores.add("README.md");
  config.ignores.add("template.md");
  config.addPassthroughCopy("assets");
  config.addPassthroughCopy("favicon.ico");

  config.addPreprocessor("unpublished", "md", data => {
    if (data.published === false) return false;
  });

  config.addCollection("notes", collection =>
    collection.getFilteredByGlob("_notes/**/*.md")
      .sort((a, b) => a.data.chapter - b.data.chapter ||
                      a.data.section - b.data.section ||
                      a.inputPath.localeCompare(b.inputPath))
  );

  return {
    dir: { includes: "_includes", layouts: "_layouts", output: "_site" },
    templateFormats: ["html", "md"],
    pathPrefix: process.env.SITE_PATH || "/"
  };
}
