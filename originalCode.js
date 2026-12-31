
// Self-invoked function (so it does not pollute the global scope)
(async function () {
  const waitForScore = (selector) => {
    console.log("Waiting for Songsterr notation to load...");

    return new Promise((resolve, reject) => {
      const start = Date.now();

      const intervalId = setInterval(() => {
        const elements = [...document.querySelectorAll(selector)];

        if (elements.length > 0) {
          clearInterval(intervalId);
          resolve(elements);
        }

        if (Date.now() - start > 30000) {
          clearInterval(intervalId);
          reject(new Error("Songsterr notation could not be located."));
        }
      }, 500);
    });
  };

  try {
    const scoreSelector = "#tablature";
    const notationSelector = "#tablature svg";

    // Locate the Songsterr tablature
    const score = await waitForScore(scoreSelector);

    const tablature = score[0];

    console.log("Songsterr tablature located.");

    // Wait for notation to finish rendering
    await document.fonts.ready;
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Make every currently rendered notation system visible
    const notation = [...tablature.querySelectorAll("svg")];

    if (!notation.length) {
      throw new Error("No SVG notation was found.");
    }

    console.log("Found", notation.length, "notation systems.");

    notation.forEach(svg => {
      svg.style.display = "block";
      svg.style.visibility = "visible";
      svg.style.opacity = "1";
      svg.style.breakInside = "avoid";
    });

    // Remove the playback cursor from the printed score
    tablature.querySelectorAll('[data-label="cursor"]').forEach(el => {
      el.style.display = "none";
    });

    // Prepare the document for PDF printing
    document.documentElement.classList.add("songsterr-print");

    const style = document.createElement("style");

    style.id = "songsterr-print-styles";

    style.textContent = `
      @page {
        size: A4;
        margin: 8mm;
      }

      @media print {

        html, body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100% !important;
          height: auto !important;
          background: white !important;
        }

        body * {
          visibility: hidden !important;
        }

        #tablature,
        #tablature * {
          visibility: visible !important;
        }

        #tablature {
          display: block !important;
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          width: 100% !important;
          height: auto !important;
          overflow: visible !important;
          background: white !important;
        }

        #tablature svg {
          display: block !important;
          visibility: visible !important;
          opacity: 1 !important;
          width: 100% !important;
          max-width: 100% !important;
          height: auto !important;
          overflow: visible !important;
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }

        #tablature svg [data-label="cursor"] {
          display: none !important;
        }
      }
    `;

    document.head.appendChild(style);

    console.log("Preparing complete tablature for printing...");

    await new Promise(resolve => setTimeout(resolve, 1000));

    // Open browser print dialog
    // Select Save as PDF as the destination.
    window.print();

    // Restore the original page after printing
    window.addEventListener("afterprint", () => {
      document.documentElement.classList.remove("songsterr-print");
      style.remove();

      notation.forEach(svg => {
        svg.style.display = "";
        svg.style.visibility = "";
        svg.style.opacity = "";
        svg.style.breakInside = "";
      });

      console.log("Original Songsterr page restored.");
    }, { once: true });

  } catch (error) {
    console.error("Songsterr PDF export failed:", error);
    alert("Could not export the Songsterr tablature: " + error.message);
  }
})();
