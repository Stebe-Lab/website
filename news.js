/*
 * All group news, newest first.
 * To add an item, copy one entry and paste it at the TOP of the list.
 *   date:  shown on the card, e.g. "2026" or "July 2025"
 *   year:  used to group items on the News page
 *   title: one short sentence, e.g. "Dr. Hashir Gauri joins the team as a postdoc. Welcome!"
 *   link:  a URL, e.g. to the paper (optional)
 * The home page shows the first 6 items; the News page shows them all.
 */
const NEWS = [
    { year: 2026, date: "2026", title: "Jacky's paper published in <i>PNAS</i>.",
      link: "https://doi.org/10.1073/pnas.2618414123" },
    { year: 2026, date: "2026", title: "Ivy's paper published in <i>ACS Applied Materials &amp; Interfaces</i>.",
      link: "https://doi.org/10.1021/acsami.5c20869" },
    { year: 2026, date: "2026", title: "Oluwafemi's paper published in <i>Advanced Materials Interfaces</i>.",
      link: "https://doi.org/10.1002/admi.70508" },
    { year: 2025, date: "Fall 2025", title: "Ting Yu (Irene) Chen joins the team as a Ph.D. student. Welcome!" },
    { year: 2025, date: "July 2025", title: "Dr. Hashir Gauri joins the team as a postdoc. Welcome!" },
    { year: 2025, date: "2025", title: "Phil's paper published in <i>Small</i>.",
      link: "https://doi.org/10.1002/smll.202504718" },
    { year: 2025, date: "2025", title: "Lanthanide-binding tag peptide paper published in <i>ACS Nano</i>.",
      link: "https://doi.org/10.1021/acsnano.5c05056" },
    { year: 2024, date: "Fall 2024", title: "Hrishabh Singh joins the team as a Ph.D. student. Welcome!" },
    { year: 2024, date: "2024", title: "Peptide surfactant paper published in <i>PNAS</i>.",
      link: "https://doi.org/10.1073/pnas.2411763121" },
    { year: 2024, date: "2024", title: "Stephen's paper published in <i>Soft Matter</i>.",
      link: "https://doi.org/10.1039/d4sm00493k" },
    { year: 2024, date: "2024", title: "Jiayi's paper published in <i>Soft Matter</i>.",
      link: "https://doi.org/10.1039/d4sm00140k" },
    { year: 2024, date: "2024", title: "Neha's paper published in <i>The Journal of Chemical Physics</i>.",
      link: "https://doi.org/10.1063/5.0189057" },
    { year: 2023, date: "Fall 2023", title: "Gabriela Gomez-Dopazo joins the team as a Ph.D. student. Welcome!" },
    { year: 2023, date: "June 2023", title: "Dr. Woojin Jung joins the team as a postdoc. Welcome!" },
    { year: 2023, date: "2023", title: "Tiancheng's paper published in <i>ACS Applied Materials &amp; Interfaces</i>.",
      link: "https://doi.org/10.1021/acsami.3c11338" },
    { year: 2023, date: "2023", title: "Tiancheng's paper published in <i>Materials Horizons</i>.",
      link: "https://doi.org/10.1039/d2mh01479c" },
    { year: 2022, date: "Fall 2022", title: "Phil Iaccarino joins the team as a Ph.D. student. Welcome!" },
    { year: 2022, date: "2022", title: "Tianyi's paper published in <i>Science Advances</i>.",
      link: "https://doi.org/10.1126/sciadv.abn8176" },
    { year: 2022, date: "2022", title: "Tianyi's paper published in <i>Advanced Functional Materials</i>.",
      link: "https://doi.org/10.1002/adfm.202205546" },
    { year: 2022, date: "2022", title: "Wilfredo's paper published in <i>ACS Nano</i>.",
      link: "https://doi.org/10.1021/acsnano.2c08916" },
    { year: 2021, date: "2021", title: "Professor Stebe elected to the National Academy of Engineering. Congratulations!",
      link: "https://www.nae.edu/248886/Dr-Kathleen-J-Stebe" },
    { year: 2021, date: "2021", title: "Jed-Joan receives an NSF Graduate Research Fellowship. Congratulations!" },
    { year: 2021, date: "Fall 2021", title: "Stephen Crane and Hoang Dinh join the team as Ph.D. students. Welcome!" },
    { year: 2021, date: "2021", title: "Mehdi's paper published in <i>Physical Review Letters</i>.",
      link: "https://doi.org/10.1103/PhysRevLett.126.228003" },
    { year: 2021, date: "Summer 2021", title: "Elaine Nagahara joins the team as a summer REU student. Welcome!" },
    { year: 2018, date: "Fall 2018", title: "Yimin's paper published in <i>Nature Communications</i>.",
      link: "https://www.nature.com/articles/s41467-018-06054-y" },
    { year: 2018, date: "Summer 2018", title: "Yimin gives an invited Distinguished Young Scholars Seminar at the University of Washington." },
    { year: 2017, date: "November 2017", title: "Martin's paper published in <i>Nature Communications</i>.",
      link: "https://www.nature.com/articles/s41467-017-01409-3" },
    { year: 2017, date: "November 2017", title: "Lisa's paper published in <i>Physical Review X</i>.",
      link: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.7.041029" },
    { year: 2017, date: "October 2017", title: "Nathan's paper published in <i>Science Advances</i>.",
      link: "http://advances.sciencemag.org/content/3/9/e1700150" },
    { year: 2017, date: "January 2017", title: "Ningwei's paper published in <i>Langmuir</i>.",
      link: "https://doi.org/10.1021/acs.langmuir.6b03406" },
    { year: 2016, date: "December 2016", title: "Holiday party at Professor Stebe's house." },
    { year: 2016, date: "October 2016", title: "Clickable Janus particle paper featured in <i>Nature Chemistry</i> News &amp; Views.",
      link: "http://www.nature.com/nchem/journal/v8/n11/full/nchem.2658.html" },
    { year: 2016, date: "October 2016", title: "Professor Stebe hosts engineers from Honeywell and the Society of Women Engineers." },
    { year: 2016, date: "July 2016", title: "Yimin's paper featured on the cover of <i>Soft Matter</i>.",
      link: "http://pubs.rsc.org/en/content/articlelanding/2016/sm/c6sm00401f" },
    { year: 2016, date: "July 2016", title: "Iris and Denise win the Best Student Paper Award at MARSS 2016. Congratulations!" },
    { year: 2016, date: "July 2016", title: "Martin's &ldquo;Inverted Cheerios Effect&rdquo; video featured in the <i>New York Times</i>.",
      link: "http://www.nytimes.com/2016/07/14/science/inverted-cheerios-effect-returns-physics-to-the-breakfast-table.html" },
    { year: 2016, date: "June 2016", title: "Lisa's paper featured on the cover of <i>PNAS</i>.",
      link: "http://www.pnas.org/content/113/26/7106.abstract" },
    { year: 2016, date: "June 2016", title: "Bijel work with the Lee lab featured in Penn News.",
      link: "https://news.upenn.edu/news/penn-team-devises-easier-way-make-bijels-complex-new-form-liquid-matter" },
    { year: 2016, date: "April 2016", title: "The lab hosts high school students for Women in Computer Science Day." },
    { year: 2015, date: "May 2015", title: "Francesca and Mohamed's liquid crystal compound lenses featured in Penn News.",
      link: "http://www.upenn.edu/pennnews/news/penn-researchers-develop-liquid-crystal-based-compound-lenses-work-insect-eyes" },
    { year: 2014, date: "2014", title: "Iris's image wins the Best Artistic Award at the NBIC NanoDay image contest. Congratulations!" },
    { year: 2014, date: "August 2014", title: "Alumna Dr. Van Truskett receives the AIChE Industrial Research &amp; Development Award. Congratulations!",
      link: "http://www.che.utexas.edu/2014/08/26/alumna-van-truskett-receives-aiche-industrial-research-development-award/" },
    { year: 2014, date: "June 2014", title: "Liana named a Gulf of Mexico Research Initiative Scholar. Congratulations!" },
    { year: 2014, date: "April 2014", title: "Lu successfully defends his Ph.D. Congratulations!" },
    { year: 2014, date: "March 2014", title: "Mohamed's liquid crystal defects paper featured by SPIE.",
      link: "http://spie.org/x106389.xml" },
    { year: 2012, date: "November 2012", title: "Mohamed's paper accepted in <i>Liquid Crystals</i>.",
      link: "http://www.tandfonline.com/doi/full/10.1080/02678292.2012.755223" },
    { year: 2012, date: "November 2012", title: "Lu's paper accepted in <i>Soft Matter</i>.",
      link: "http://pubs.rsc.org/en/content/articlelanding/2013/SM/C2SM27020J" },
    { year: 2012, date: "September 2012", title: "Review featured on the cover of <i>Journal of Colloid and Interface Science</i>.",
      link: "http://www.sciencedirect.com/science/article/pii/S0021979712008235" },
    { year: 2012, date: "August 2012", title: "PNAS paper on capillary migration of rod-like particles featured on Phys.org.",
      link: "http://www.pnas.org/content/early/2011/12/15/1116344108.abstract" }
];

function newsCard(n) {
    return '<div class="news-card">' +
        '<span class="news-date">' + n.date + '</span>' +
        '<h3>' + n.title + '</h3>' +
        (n.link ? '<p class="news-link"><a href="' + n.link + '" target="_blank">' +
            (n.title.includes('paper') ? 'Read the paper' : 'Read more') + ' &rarr;</a></p>' : '') +
        '</div>';
}

/* Home page: the newest items */
function renderLatestNews(id, count) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = NEWS.slice(0, count).map(newsCard).join('');
}

/* News page: every item, grouped by year */
function renderNewsArchive(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const years = [...new Set(NEWS.map(n => n.year))];
    el.innerHTML = years.map(y =>
        '<h2 id="y' + y + '">' + y + '</h2><div class="news-grid">' +
        NEWS.filter(n => n.year === y).map(newsCard).join('') + '</div>'
    ).join('');
}
