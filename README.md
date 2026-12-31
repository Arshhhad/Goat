# Arshad Khan — Ascent · Field Notes

I lead TeamConnect upgrades for enterprise legal teams at Mitratech. I work with clients to plan releases, test the workflows they rely on and decide when to go live.

[**Explore the portfolio**](https://arshhhad.github.io/Goat/) · [**See the design history**](https://arshhhad.github.io/Goat/evolution/) · [Résumé](./Arshad-Khan-Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/arshad-khan-a5bb51229/) · [Email](mailto:arshad.job255@gmail.com)

[![A traveller crossing a bridge in the mountains](./og-image.png)](https://arshhhad.github.io/Goat/)

## Selected results

- **15+ production go-lives** across TeamConnect 7.x and 8.0.
- **Nine upgrades at once** with client IT, project managers, hosting, support and engineering.
- **Two delivery teams** adopted my AI-assisted Upgrade Daily Brief.

I started in testing at Jio and moved into business analysis at Infosys before joining Mitratech. I was promoted to Professional Services Consultant I in August 2026. I’m working toward solutions architecture, with a focus on scoping, estimation and explaining technical trade-offs.

## Explore the portfolio

Choose **Overview** to see the results first. Choose **Start the crossing** for the guided route. Use the snowflake to change the weather or the motion control to pause movement. The page also respects the system preference for reduced motion.

| Section | What to try |
| --- | --- |
| Mountain crossing | Visit the five checkpoints for examples of validation, risk, ownership, escalation and dependencies. |
| Decision room | An invoice won’t save. Decide what to report about routing and approval. |
| Project notebook | Open a case, expand the story and turn the page using the button, arrow keys or a horizontal swipe. |
| Results | Choose a figure for the context behind it and a link to the relevant work. |
| Career route | Select a stop from Jio through Mitratech to see how my responsibilities changed. |
| My desk | Open the notebook, laptop or camera. Return with the back button or Escape. |
| AI Upgrade Daily Brief | Build a sample brief and toggle the sign-in result to see the next action change. |
| Upgrade Impact Radar | Choose sign-in, invoicing or search, then try a passing or failing test. |

The case studies omit client identities. The two project examples use fictional inputs and local rules. They do not connect to email, calendars, external AI services or client systems. The portfolio makes no network requests for fonts, artwork or scripts. Contact links open the visitor’s chosen app or browser.

## How this site evolved

The first portfolio described my responsibilities. With each revision I wanted to answer a more useful question for someone considering working with me. What would I do if a release was due on Friday and a key workflow failed on Thursday?

The [four-stage gallery](https://arshhhad.github.io/Goat/evolution/) compares the [original portfolio](https://github.com/Arshhhad/Goat/tree/96aff193923484196b631d3fbdc089c55806a819), the [portrait layout](https://github.com/Arshhhad/Goat/tree/cc5007532b7f9d8ff373903d446f4056227b1d85), the first mountain prototype and the current Field Notes edition. The gallery uses screenshots so earlier drafts stay out of the live experience.

## Run locally

Clone the repository and start a static server from its root.

```sh
git clone https://github.com/Arshhhad/Goat.git
cd Goat
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:8000/) or [the gallery](http://127.0.0.1:8000/evolution/). The site runs in a browser without a build step. GitHub Pages publishes the root of `main`.

## Working on the site

- `index.html` contains the portfolio. `assets/portfolio.css` handles the layout, typography and responsive styles.
- `assets/js/stories.js` holds the case studies and delivery examples. `portfolio.js` and `details.js` handle the controls, accessibility and sample workflows.
- `assets/js/valley.js`, `art.js` and `scene.js` project the bridge, traveller, dominoes, mountain route and notebook pages with Canvas and CSS transforms.
- `evolution/` contains the gallery and its four static previews.
- [DM Sans](assets/DM-Sans-OFL.txt) and [Playfair Display](assets/Playfair-OFL.txt) are bundled under the SIL Open Font License.

© 2026 Arshad Khan
