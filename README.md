# Google Apps Script AI automation example

A functioning project where I demonstrate how to create an AI automation using Google Script.

This automation is just an example of how you can create a Google Script AI automation that runs by Google without needing a provider or own server.
It simply reads questions from cells A2-AXX in your Sheet and puts the answers to cells B2-BXX.

This project also uses (Deno runtime)[https://deno.com/] for better experience.

## Advantages
When comparing this to AI automation using server-run Typescript or Make/N8N automations, this solution has many advantages.
- **No server is needed to run this** since it runs as Google Script
- **Best UX for Google Sheet automation** - this triggers from inside of the Sheet, so user can run it inside the table. Can be also set to react to events inside the table without the button triggering it.
- **Clasp deploys your code to Google Script**, so you can save this as any code project. You can write it in your IDE of choice, version it with Git, etc.

### Limitations
Of course, you have to know how to code, so this limitation still applies for no-code tool users. Also, from javascript perspective, you cannot use async/await functions.

## Instalation and use

1. Install [Deno](https://deno.land/manual/getting_started/installation)
2. Install dependencies
```sh
deno install
```
3. Create a Google Sheet
4. Click on Extentions -> Apps Script
5. In Project Settings, get the Script ID
6. In Project Settings, save your GEMINI_API_KEY as Script property
7. run `deno task login` to login with Clasp
8. use your Script ID in `clasp.json` file
9. run `deno task deploy`
10. In your Google Sheet, add some questions to fields A2-AXX
11. In your Google Sheet, use the menu item Automation -> Start
12. Confirm permissions
13. Enjoy

### Flow
You can change the code here as you want, you always have to depoy it using `deno task deploy`.

### Capabilities
You can automate a lot of Google products like this, not only Google Sheets like this, f.e.
- Gmail
- Classroom
- Calendar
- Docs

Check the (Google Apps Script documentation[https://developers.google.com/apps-script]).

### Technologies

- Deno
- Google Script
- (Clasp)[https://github.com/google/clasp] for local development of Google
  Script
- Google Gemini
- ESBuild

## To start your own

If you want to create a project from scratch, follow these steps:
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