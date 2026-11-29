# Goodworks Guide

i want to create a new project where you modify https://github.com/vornvoskhq/fortune. To improve the piblic facing UI
I am creating app of the following type:

AI & Gen-AI – AI-Driven Co-Pilots: the app guides users through nonprofit formation and management, reuses their information, and prepares reports and form fields for their review.
AI & Gen-AI – Retrieval-Augmented Generation (RAG), for grounding reports in local guidance and source materials.
AI & Gen-AI – Explainable AI, through traceability from form fields to user inputs and generated outputs.
Security & Compliance – Regulatory Affairs, because workflows help users prepare state and federal filings.

It is composed of mainly the cards/ (for non-profit org and management) and orgapp/ (for pursuing funding oppurtunities) there are a few other webpages which are for my internal use (not exposed publicly) for managing the software project so therefore out of scope for your work.
	
I want to position this as an assistant for simplifying tasks involved in non-profit formation,management,funding search. Being easy and intuitive to navigate, and accessible to anyone. Speciifcally i got this idea for managing religious related non-profits, so the style and theme should be inviting and encouraging for that market of people who want faith based organizations.

1. i dont want to make "spiritual" explicit, so to not turn away secular non-profits. but i believe its my strongest market.
2. the preview should illustrate how the app can help with management tasks. State-specific formation guidance currently covers Delaware, Maryland, New Jersey, New York, Ohio, and Pennsylvania; keep those paths distinct from where an organization serves people or fundraises.
3. we dont want to expose LLM in the public facing non-subscription website because it costs money, so instead have a walkthrough with simulated user entry and responses.
4. i like the card based interface, but mine so far is very bare bones and not very user friendly. for the demo, improve it for the target markets and users. have sliding card animation. make all the user inputs logical and user friendly asking non-personally invasive questions. but show simulated ai suggestions in the form of a guided tour of the app.
5. highlight all the things and capabilities it does - form, manage (multiple tasks), tax filing, compliance, funding search and suggestion --- your work will help inform the user experience of the full app, though we are only revealing a simulated walkthrough on this public facing website.
6. use language that is accessible and facing towards the target markets, dont make anything seem overly technical, though accentuate our main claims of product use-value and viability.
7. The main page should offer the service in exchange for subscription payments, but offer a free tier where a new user could see what the full app does what actions its performed in terms of importance and simplification of tasks etc. so free tier should be not allow the full workflow and navigation, but stop after maybe walking the user through a few cards and offer pre-filled AI suggestions. full workflow, full funding search results, full government form filling should be hidden only with an active paid subscription.
8. Use indirect christian themes and styles (sky clouds, etc) without being overtly christian. but definitiely inviting to people who want to do public good through a non-profit, but maybe were too confused or concerned by the complexity of managing one, and now see my app as a way to simplify that process.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/119b3577-d781-4833-9f4f-f67ac8504430).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
