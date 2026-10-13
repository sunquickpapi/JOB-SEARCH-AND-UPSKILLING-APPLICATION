# JobSeek: inclusive job search and upskilling

A mobile-first job platform designed for people with disabilities. JobSeek matches users to jobs based on their skills and accessibility needs, helps them build skills through courses, and connects them with peer support. Accessibility is built into every screen, not added on.

<img width="372" height="769" alt="image" src="https://github.com/user-attachments/assets/aa199a31-9772-4f79-afe7-b9b5dc885e8d" /> <img width="361" height="766" alt="image" src="https://github.com/user-attachments/assets/a27e7d10-57c9-4ed2-8aae-812082033008" /> <img width="364" height="764" alt="image" src="https://github.com/user-attachments/assets/20e946ed-1281-412e-8f08-0bed1089f5c4" />  <img width="390" height="767" alt="image" src="https://github.com/user-attachments/assets/da066098-3559-474a-9e79-cad6eee2fefe" />


## Features

- **Disability profile.** Users set their accessibility needs once, and recommendations and the interface adapt to them.
- **Smart job matching.** A "Recommended for You" feed, plus search with filters.
- **Job details and applications.** View a role, apply, save jobs and track sent applications.
- **Skills and training.** Track skill progress and the courses you're taking.
- **Community hub.** Peer support, mentorship and disability-specific forums.
- **Notifications** for application updates.

### Accessibility

- **Hover-to-speech.** With the visual impairment profile on, hovering over any text or button reads it aloud (Web Speech API).
- **High-contrast mode** that switches automatically with the profile.
- **Screen reader support** with ARIA labels, live regions and modal roles throughout.
- **Larger text** options and click sounds for audio feedback.
- **Touch enhancements** for easier tapping on mobile.

See [TESTING_GUIDE.md](TESTING_GUIDE.md) for how to try the hover-to-speech feature.

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | HTML, Tailwind CSS, vanilla JavaScript |
| Accessibility | Web Speech API, Web Audio API, ARIA |
| Data | Browser localStorage (prototype, no backend yet) |
| Icons | Lucide |

## Screens

| Page | File |
|---|---|
| Welcome and onboarding | `start.html`, `intro.html` |
| Sign in / sign up | `signin.html`, `signup.html` |
| Dashboard | `mainpage.html` |
| Search and filter | `search.html` |
| Job details | `jobdetail.html` |
| Saved jobs / applications | `savedjobs.html`, `sentapplication.html` |
| Skills and training | `skills.html` |
| Community | `community.html` |
| Profile | `profile.html` |

## Running it locally

No install needed. Clone the repo and open `start.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Author

**Muhammad Naufal Mohd Nizam**, Intelligent System Engineering student at UiTM
[Portfolio](https://fvlnzm.my) · [LinkedIn](https://www.linkedin.com/in/muhammad-naufal-bin-mohd-nizam-0603b2279)
