# Reading notes

## Software architecture and runtime tools

- Simon Brown's C4 diagrams let readers zoom into a single container or component. His notation guide asks authors to describe what passes along each arrow. Pick the zoom level that answers the question and use a verb the reader can check in the code. [C4 diagrams](https://c4model.com/diagrams) · [Notation](https://c4model.com/diagrams/notation)
- Philippe Kruchten walks through a telephone going off-hook to see which objects and processes must cooperate. Try walking one real request through an architecture map to find a missing participant or a mislabeled dependency. [The 4+1 View Model of Software Architecture, 1995, pp. 9–10](https://arxiv.org/pdf/2006.04975#page=9)
- The GDB manual prints the active frame as `#0`. Its three-frame example explicitly says that more frames follow. Preserve the debugger's numbering and label any cutoff. A Python exception traceback can also contain entries added while handling the error. [Debugging with GDB, “Backtraces”](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Backtrace.html) · [Python data model, “Traceback objects”](https://docs.python.org/3/reference/datamodel.html#traceback-objects)
- OpenTelemetry describes linking queued work to an earlier trace even when the work starts later. Use that link to draw a causal connection between the two operations. Each can have its own local stack. [OpenTelemetry, “Span Links”](https://opentelemetry.io/docs/concepts/signals/traces/#span-links)
- Brendan Gregg groups matching stack samples so that common ancestry shares one rectangle. A wide ancestor can have little work of its own. Keep sample weight, stack depth and elapsed time distinct when explaining a profile. [Flame Graphs](https://www.brendangregg.com/flamegraphs.html)

## Graph reading

- Colin Ware and colleagues measured how quickly people could follow a shortest path. Bends and crossings on that path mattered more than crossings elsewhere. Spend layout effort on the route the reader needs. [Cognitive Measurements of Graph Aesthetics, 2002](https://www.cs.kent.edu/~jmaletic/cs63903/papers/Ware02.pdf#page=6)
- Frank van Ham and Adam Perer drew fading edge ends where a citation graph had hidden neighbors. A label such as `other callers omitted` gives a cropped code diagram the same cue. [Search, Show Context, Expand on Demand, 2009, fig. 3](https://perer.org/papers/adamPerer-DOIGraphs-InfoVis2009.pdf#page=5)
- Christian Partl and colleagues lined up paths at a node chosen by the reader. Keep one row per run and align the shared frame to show where a retry or a fallback diverges. [Pathfinder, 2016, fig. 6](https://vcg.seas.harvard.edu/publications/20160101-pathfinder/paper#page=7)

## Field guides and scores

- MOLA's music preparation guide asks for rehearsal marks that match the full score and an audible cue for a player returning after a long rest. Repeat the exact event name at the worker's entry so someone reading its stack can find the publisher. [Guidelines for Music Preparation, 2017, p. 5](https://mola-inc.s3.eu-west-1.amazonaws.com/files/mola3/MOLA-Guidelines-for-Music-Preparation.pdf#page=5)
- Helicopter chartmakers can use a small ground feature as a landmark in open country. The same feature can be hard to pick out in a city. Choose a route or symbol the reader can recognize in the surrounding code. [Interagency Air Committee, Helicopter Route Charts, 2022, §3.1](https://www.faa.gov/air_traffic/flight_info/aeronav/iac/media/IAC15/IAC-15-22AUG2022-complete.pdf#page=23)
- Federal geologic map symbols distinguish uncertainty about a contact's position from doubt about whether it exists. Put uncertainty on the relationship it affects. “Consumer unknown” and “delivery unobserved” describe different gaps. [FGDC, Digital Cartographic Standard for Geologic Map Symbolization, 2006, §1.1](https://ngmdb.usgs.gov/fgdc_gds/geolsymstd/fgdc-geolsym-allnocharts.pdf#page=51)
- Edward Harris draws stratigraphic units on separate branches when the excavation establishes no direct relationship. Keep independent callbacks on separate branches when a log gives their print order but no causal link. [Principles of Archaeological Stratigraphy, 1989, fig. 9](https://harrismatrix.com/wp-content/uploads/2019/01/Principles_of_Archaeological_Stratigraphy.-2nd-edition.pdf#page=51)

## Layouts to try

**An overview with one route.** Pair Brown's zoom levels with the chartmakers' landmarks. For onboarding, identify the process that owns a familiar endpoint, then follow one request through it. Reuse the process name when opening up its internals.

**Two stacks joined by a cue.** Pair OpenTelemetry's span links with the players' rehearsal cues. Put the publisher and consumer in separate stacks. Write the topic at both ends and put the correlation evidence, or the gap, between them. Use this when a request outlives its handler.

```text
Example source map
Upload API ──publishes──▶ image.uploaded ◀──subscribes── Thumbnail worker

Example capture from Thumbnail worker, outermost caller first
receive → resize → encode [active]

The subscription is known. This capture has no ID linking it to a particular upload.
```

**Two runs aligned at a decision.** Pair Pathfinder's shared node with Harris's independent branches. Align a cache hit and a miss at the lookup. Leave each run's suffix on its own row so the reader can see exactly which run reached storage.
