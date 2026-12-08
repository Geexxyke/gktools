# Architecture rules
- Load media editors on demand behind Suspense so the home screen does not load every processing library.
- Use responsive constrained editor grids and pointer events for image selections so the same tools work with mouse and touch.- Identity Generator calls external providers (address, face, phone) only inside a server function and degrades each one independently, so one failing provider never blocks the profile.
