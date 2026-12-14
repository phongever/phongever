import { defineConfig } from "astro/config";
import NetlifyCMS from "astro-netlify-cms";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

dayjs.tz.setDefault("Asia/Ho_Chi_Minh");

// https://astro.build/config
export default defineConfig({
  site: "https://phongever.xyz",
  markdown: {
    shikiConfig: {
      theme: "monokai",
    },
  },
  integrations: [
    NetlifyCMS({
      config: {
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
                date_format: "DD-MM-YYYY",
              },
              { name: "body", widget: "markdown", label: "Body" },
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
      },
    }),
  ],
});
