/*
 * All group news, newest first.
 * To add an item, copy one entry and paste it at the TOP of the list.
 *   date:  shown on the card, e.g. "2026" or "July 2025"
 *   year:  used to group items on the News page
 *   title: one short sentence, e.g. "Hashir joins the team"
 *   text:  one short line under the headline, e.g. the paper title or "Welcome Hashir as a new postdoc!" (optional)
 *   link:  a URL, e.g. to the paper (optional)
 *   album: the id of a photo album in media.js, e.g. "2026-zhijian-defense" (optional; adds a "See the photos" link)
 * The home page shows every item in a sideways scroller, newest first.
 */
const NEWS = [
    { year: 2026, date: "November 25, 2026", title: "Jacky's paper published in <i>PNAS</i>",
      text: "&ldquo;A sweeping twist defect as a topological flagellum that enhances colloid translation&rdquo;",
      link: "https://doi.org/10.1073/pnas.2618414123" },
    { year: 2026, date: "September 22, 2026", title: "Zhijian successfully defends thesis",
      text: "Congratulations, Dr. Zhou!", album: "2026-zhijian-defense" },
    { year: 2026, date: "September 15, 2026", title: "Stephen successfully defends thesis",
      text: "Congratulations, Dr. Crane!", album: "2026-stephen-defense" },
    { year: 2026, date: "May 2, 2026", title: "Oluwafemi's paper published in <i>Advanced Materials Interfaces</i>",
      text: "&ldquo;Magnetically actuated drops-on-stilts microrobots for transport and delivery of hydrophobic cargo&rdquo;",
      link: "https://doi.org/10.1002/admi.70508" },
    { year: 2026, date: "May 2026", title: "Elham joins the team",
      text: "Welcome Elham as a new postdoc!" },
    { year: 2026, date: "February 12, 2026", title: "Ivy's paper published in <i>ACS Applied Materials &amp; Interfaces</i>",
      text: "&ldquo;pH-tunable, ligand-free selective separation of rare earth elements using silica nanoparticles&rdquo;",
      link: "https://doi.org/10.1021/acsami.5c20869" },
    { year: 2025, date: "November 24, 2025", title: "Jacky successfully defends thesis",
      text: "Congratulations, Dr. Zhang!", album: "2025-jacky-defense" },
    { year: 2025, date: "November 3, 2025", title: "Phil's paper published in <i>Small</i>",
      text: "&ldquo;3D printing of bicontinuous nanoparticle-stabilized emulsion gels via co-solvent removal&rdquo;",
      link: "https://doi.org/10.1002/smll.202504718" },
    { year: 2025, date: "October 6, 2025", title: "Lanthanide-binding tag peptide paper published in <i>ACS Nano</i>",
      text: "&ldquo;Supramolecular assembly of lanthanide-binding tag peptides for aqueous separation of rare earth elements&rdquo;",
      link: "https://doi.org/10.1021/acsnano.5c05056" },
    { year: 2025, date: "September 23, 2025", title: "Oluwafemi successfully defends thesis",
      text: "Congratulations, Dr. Ligan!", album: "2025-oluwafemi-defense" },
    { year: 2025, date: "Fall 2025", title: "Irene joins the team",
      text: "Welcome Irene as a new Ph.D. student!" },
    { year: 2025, date: "August 29, 2025", title: "Ivy successfully defends thesis",
      text: "Congratulations, Dr. Dai!", album: "2025-ivy-defense" },
    { year: 2025, date: "July 2025", title: "Hashir joins the team",
      text: "Welcome Hashir as a new postdoc!" },
    { year: 2025, date: "June 25, 2025", title: "Jed-Joan successfully defends thesis",
      text: "Congratulations, Dr. Edziah!" },
    { year: 2024, date: "December 19, 2024", title: "Peptide surfactant paper published in <i>PNAS</i>",
      text: "&ldquo;Lanthanide binding peptide surfactants at air&ndash;aqueous interfaces for interfacial separation of rare earth elements&rdquo;",
      link: "https://doi.org/10.1073/pnas.2411763121" },
    { year: 2024, date: "Fall 2024", title: "Hrishabh joins the team",
      text: "Welcome Hrishabh as a new Ph.D. student!" },
    { year: 2024, date: "August 5, 2024", title: "Stephen's paper published in <i>Soft Matter</i>",
      text: "&ldquo;Interfacial rheology of lanthanide binding peptide surfactants at the air&ndash;water interface&rdquo;",
      link: "https://doi.org/10.1039/d4sm00493k" },
    { year: 2024, date: "June 21, 2024", title: "Jiayi's paper published in <i>Soft Matter</i>",
      text: "&ldquo;Swimmers at interfaces enhance interfacial transport&rdquo;",
      link: "https://doi.org/10.1039/d4sm00140k" },
    { year: 2024, date: "February 29, 2024", title: "Neha's paper published in <i>The Journal of Chemical Physics</i>",
      text: "&ldquo;Nonmonotonic polymer translocation kinetics through nanopores under changing surface&ndash;polymer interactions&rdquo;",
      link: "https://doi.org/10.1063/5.0189057" },
    { year: 2023, date: "October 9, 2023", title: "Tiancheng's paper published in <i>ACS Applied Materials &amp; Interfaces</i>",
      text: "&ldquo;Bioinspired switchable passive daytime radiative cooling coatings&rdquo;",
      link: "https://doi.org/10.1021/acsami.3c11338" },
    { year: 2023, date: "Fall 2023", title: "Gabriela joins the team",
      text: "Welcome Gabriela as a new Ph.D. student!" },
    { year: 2023, date: "July 14, 2023", title: "Arthur successfully defends thesis",
      text: "Congratulations, Dr. Wang!", album: "2023-arthur-defense" },
    { year: 2023, date: "June 2023", title: "Woojin joins the team",
      text: "Welcome Woojin as a new postdoc!" },
    { year: 2023, date: "February 7, 2023", title: "Tiancheng's paper published in <i>Materials Horizons</i>",
      text: "&ldquo;Bicontinuous interfacially jammed emulsion gels with nearly uniform sub-micrometer domains via regulated co-solvent removal&rdquo;",
      link: "https://doi.org/10.1039/d2mh01479c" },
    { year: 2022, date: "November 30, 2022", title: "Wilfredo's paper published in <i>ACS Nano</i>",
      text: "&ldquo;Ionic strength-dependent assembly of polyelectrolyte-nanoparticle membranes via interfacial complexation at a water-water interface&rdquo;",
      link: "https://doi.org/10.1021/acsnano.2c08916" },
    { year: 2022, date: "Fall 2022", title: "Phil joins the team",
      text: "Welcome Phil as a new Ph.D. student!" },
    { year: 2022, date: "August 26, 2022", title: "Tianyi's paper published in <i>Science Advances</i>",
      text: "&ldquo;Topological defect-propelled swimming of nematic colloids&rdquo;",
      link: "https://doi.org/10.1126/sciadv.abn8176" },
    { year: 2022, date: "August 10, 2022", title: "Tianyi's paper published in <i>Advanced Functional Materials</i>",
      text: "&ldquo;Nematic colloidal micro-robots as physically intelligent systems&rdquo;",
      link: "https://doi.org/10.1002/adfm.202205546" },
    { year: 2021, date: "Fall 2021", title: "Stephen and Hoang join the team",
      text: "Welcome Stephen and Hoang as new Ph.D. students!" },
    { year: 2021, date: "June 2, 2021", title: "Mehdi's paper published in <i>Physical Review Letters</i>",
      text: "&ldquo;Interfacial flow around Brownian colloids&rdquo;",
      link: "https://doi.org/10.1103/PhysRevLett.126.228003" },
    { year: 2021, date: "Summer 2021", title: "Elaine joins the team",
      text: "Welcome Elaine as a summer REU student!" },
    { year: 2021, date: "2021", title: "Jed-Joan receives an NSF Graduate Research Fellowship",
      text: "Congratulations, Jed-Joan!" },
    { year: 2021, date: "2021", title: "Professor Stebe elected to the National Academy of Engineering",
      text: "For contributions to understanding of nonequilibrium processes at soft matter interfaces.",
      link: "https://www.nae.edu/248886/Dr-Kathleen-J-Stebe" },
];

function newsCard(n) {
    return '<div class="news-card">' +
        '<span class="news-date">' + n.date + '</span>' +
        '<h3>' + n.title + '</h3>' +
        (n.text ? '<p>' + n.text + '</p>' : '') +
        (n.link ? '<p class="news-link"><a href="' + n.link + '" target="_blank">' +
            (n.title.includes('paper') ? 'Read the paper' : 'Read more') + ' &rarr;</a></p>' : '') +
        (n.album ? '<p class="news-link"><a href="media.html#' + n.album + '">See the photos &rarr;</a></p>' : '') +
        '</div>';
}

/* Home page: all items, grouped into pages of 6 for the sideways scroller */
function renderLatestNews(id, perPage) {
    const el = document.getElementById(id);
    if (!el) return;
    let html = '';
    for (let i = 0; i < NEWS.length; i += perPage) {
        html += '<div class="news-page">' + NEWS.slice(i, i + perPage).map(newsCard).join('') + '</div>';
    }
    el.innerHTML = html;
}
