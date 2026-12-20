import type CMS from "decap-cms-app";

const config = {
  load_config_file: false,
  local_backend: import.meta.env.DEV,
  backend: import.meta.env.PROD
    ? {
        name: "github",
        repo: "phongever/phongever",
      }
    : {
        name: "git-gateway",
      },
  publish_mode: "editorial_workflow",
  media_folder: "src/content/uploads",
  public_folder: "../uploads",
  collections: [
    {
      name: "blog",
      label: "Blog",
      folder: "src/content/blog",
      create: true,
      delete: true,
      fields: [
        { name: "title", widget: "string", label: "Title" },
        {
          name: "date",
          widget: "datetime",
          label: "Date",
          default: "{{now}}",
          format: "YYYY-MM-DD[T]00:00:00.000[Z]",
        },
        {
          name: "body",
          widget: "richtext",
          label: "Body",
          buttons: [
            "bold",
            "italic",
            "code",
            "link",
            "quote",
            "bulleted-list",
            "numbered-list",
          ],
          modes: ["rich_text", "raw"],
        },
      ],
    },
    {
      label: "Pages",
      name: "pages",
      files: [
        {
          label: "Home",
          name: "home",
          file: "src/content/pages/home.md",
          fields: [{ label: "Body", name: "body", widget: "markdown" }],
        },
      ],
    },
  ],
} satisfies NonNullable<Parameters<typeof CMS.init>[0]>["config"];

export default config;
