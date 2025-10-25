# AI Automation that maps Google Docs document data to Google Sheet

A functioning project where I demonstrate how to create an AI automation using Google Script.

This automation analyzes Google Doc content via Gemini LLM and maps data from the document into Google Sheet cells. The script is started via a document menu button in Google Sheet and all the mapping is dynamically changable via another table, so that when anything is changed in the sheets, the end user can change the mapping themselves wihout changing the code.

## Advantages
When comparing this to AI automation using server-run Typescript or Make/N8N automations, this solution has many advantages.
- **No server is needed to run this** since it runs as Google Script
- **Best UX for Google Sheet automation** - this triggers from inside of the Sheet, so user can run it inside the table. Can be also set to react to events inside the table without the button triggering it.
- **Clasp deploys your code to Google Script**, so you can save this as any code project. You can write it in your IDE of choice, version it with Git, etc.

### Limitations
Of course, you have to know how to code, so this limitation still applies for no-code tool users. Also, from javascript perspective, you cannot use async/await functions.

### Technologies

- Deno
- Google Script
- (Clasp)[https://github.com/google/clasp] for local development of Google
  Script
- Google Gemini
- ESBuild

## To start your own

If you want to create something similar, follow these steps:
Install [Deno](https://deno.land/manual/getting_started/installation)
Clone [this template](https://github.com/proudust/gas-deno-starter/generate)

### Clasp
Login to Google Clasp
```sh
deno run -A npm:@google/clasp@2.4.2 login
```

After login, `~/.clasprc.json` will be generated. If you want to deploy Google
Apps Script from GitHub Actions, paste the contents of `~/.clasprc.json` into
your repository secrets with the name `CLASPRC`.

Now you have to configure your  **.clasp.json** by adding your Script ID. [What is Script ID ?](https://github.com/google/clasp#scriptid-required)

And finally, edit your **appsscript.json**. [What is appsscript.json ?](https://developers.google.com/apps-script/concepts/manifests)

### Gemini API key
Since this project uses Gemini LLM, you have to include your `GEMINI_API_KEY` in a `.env` file.

Whenever you are done with your scripts, you can...
### Deploy your scripts

**Build and Deploy**

```sh
deno task deploy
```

```sh
$ deno task deploy
Task deploy deno task build && deno task build deploy
Task build deno run --allow-env --allow-net --allow-read --allow-run --allow-write --unstable _build.ts
Task build deno run --allow-env --allow-net --allow-read --allow-run --allow-write --unstable _build.ts "deploy"
Warning: Not implemented: process.on("rejectionHandled")
└─ dist/appsscript.json
└─ dist/out.js
Pushed 2 files.
```

**LICENSE**

```md
MIT License

Copyright (c) [Year] Jozef Čambora

Permission is hereby granted, free of charge, to any person obtaining a copy
```