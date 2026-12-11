/*
 * All group news, newest first.
 * To add an item, copy one entry and paste it at the TOP of the list.
 *   date:  shown on the card, e.g. "2026" or "July 2025"
 *   year:  used to group items on the News page
 *   title: one short sentence, e.g. "Dr. Hashir Gauri joins the team as a postdoc. Welcome!"
 *   text:  one short line under the headline, e.g. the paper title (optional)
 *   link:  a URL, e.g. to the paper (optional)
 * The home page shows the first 6 items; the News page shows them all.
 */
const NEWS = [
    { year: 2026, date: "November 25, 2026", title: "Jacky's paper published in <i>PNAS</i>.",
      text: "&ldquo;A sweeping twist defect as a topological flagellum that enhances colloid translation&rdquo;",
      link: "https://doi.org/10.1073/pnas.2618414123" },
    { year: 2026, date: "September 22, 2026", title: "Zhijian successfully defends thesis",
      text: "Congratulations, Dr. Zhou!" },
    { year: 2026, date: "September 15, 2026", title: "Stephen successfully defends thesis",
      text: "Congratulations, Dr. Crane!" },
    { year: 2026, date: "May 2, 2026", title: "Oluwafemi's paper published in <i>Advanced Materials Interfaces</i>.",
      text: "&ldquo;Magnetically actuated drops-on-stilts microrobots for transport and delivery of hydrophobic cargo&rdquo;",
      link: "https://doi.org/10.1002/admi.70508" },
    { year: 2026, date: "May 2026", title: "Dr. Elham Rahimi joins the team as a postdoc. Welcome!",
      text: "Elham will work on selective recovery of rare earth elements using chelating surfactants and foam fractionation." },
    { year: 2026, date: "February 12, 2026", title: "Ivy's paper published in <i>ACS Applied Materials &amp; Interfaces</i>.",
      text: "&ldquo;pH-tunable, ligand-free selective separation of rare earth elements using silica nanoparticles&rdquo;",
      link: "https://doi.org/10.1021/acsami.5c20869" },
    { year: 2025, date: "November 25, 2025", title: "Jacky successfully defends thesis",
      text: "Congratulations, Dr. Zhang!" },
    { year: 2025, date: "November 3, 2025", title: "Phil's paper published in <i>Small</i>.",
      text: "&ldquo;3D printing of bicontinuous nanoparticle-stabilized emulsion gels via co-solvent removal&rdquo;",
      link: "https://doi.org/10.1002/smll.202504718" },
    { year: 2025, date: "October 6, 2025", title: "Lanthanide-binding tag peptide paper published in <i>ACS Nano</i>.",
      text: "&ldquo;Supramolecular assembly of lanthanide-binding tag peptides for aqueous separation of rare earth elements&rdquo;",
      link: "https://doi.org/10.1021/acsnano.5c05056" },
    { year: 2025, date: "September 23, 2025", title: "Oluwafemi successfully defends thesis",
      text: "Congratulations, Dr. Ligan!" },
    { year: 2025, date: "Fall 2025", title: "Ting Yu (Irene) Chen joins the team as a Ph.D. student. Welcome!",
      text: "Irene will work on stimuli-responsive neuron-inspired droplets." },
    { year: 2025, date: "August 29, 2025", title: "Ivy successfully defends thesis",
      text: "Congratulations, Dr. Dai!" },
    { year: 2025, date: "July 2025", title: "Dr. Hashir Gauri joins the team as a postdoc. Welcome!",
      text: "Hashir will work on rare earth element recovery." },
    { year: 2025, date: "June 25, 2025", title: "Jed-Joan successfully defends thesis",
      text: "Congratulations, Dr. Edziah!" },
    { year: 2024, date: "December 19, 2024", title: "Peptide surfactant paper published in <i>PNAS</i>.",
      text: "&ldquo;Lanthanide binding peptide surfactants at air&ndash;aqueous interfaces for interfacial separation of rare earth elements&rdquo;",
      link: "https://doi.org/10.1073/pnas.2411763121" },
    { year: 2024, date: "Fall 2024", title: "Hrishabh Singh joins the team as a Ph.D. student. Welcome!",
      text: "Hrishabh will work on computational design of metal binders." },
    { year: 2024, date: "August 5, 2024", title: "Stephen's paper published in <i>Soft Matter</i>.",
      text: "&ldquo;Interfacial rheology of lanthanide binding peptide surfactants at the air&ndash;water interface&rdquo;",
      link: "https://doi.org/10.1039/d4sm00493k" },
    { year: 2024, date: "June 21, 2024", title: "Jiayi's paper published in <i>Soft Matter</i>.",
      text: "&ldquo;Swimmers at interfaces enhance interfacial transport&rdquo;",
      link: "https://doi.org/10.1039/d4sm00140k" },
    { year: 2024, date: "February 29, 2024", title: "Neha's paper published in <i>The Journal of Chemical Physics</i>.",
      text: "&ldquo;Nonmonotonic polymer translocation kinetics through nanopores under changing surface&ndash;polymer interactions&rdquo;",
      link: "https://doi.org/10.1063/5.0189057" },
    { year: 2023, date: "October 9, 2023", title: "Tiancheng's paper published in <i>ACS Applied Materials &amp; Interfaces</i>.",
      text: "&ldquo;Bioinspired switchable passive daytime radiative cooling coatings&rdquo;",
      link: "https://doi.org/10.1021/acsami.3c11338" },
    { year: 2023, date: "Fall 2023", title: "Gabriela Gomez-Dopazo joins the team as a Ph.D. student. Welcome!",
      text: "Gabriela will work on bicontinuous interfacially jammed emulsion gels." },
    { year: 2023, date: "June 2023", title: "Dr. Woojin Jung joins the team as a postdoc. Welcome!" },
    { year: 2023, date: "February 7, 2023", title: "Tiancheng's paper published in <i>Materials Horizons</i>.",
      text: "&ldquo;Bicontinuous interfacially jammed emulsion gels with nearly uniform sub-micrometer domains via regulated co-solvent removal&rdquo;",
      link: "https://doi.org/10.1039/d2mh01479c" },
    { year: 2022, date: "November 30, 2022", title: "Wilfredo's paper published in <i>ACS Nano</i>.",
      text: "&ldquo;Ionic strength-dependent assembly of polyelectrolyte-nanoparticle membranes via interfacial complexation at a water-water interface&rdquo;",
      link: "https://doi.org/10.1021/acsnano.2c08916" },
    { year: 2022, date: "Fall 2022", title: "Phil Iaccarino joins the team as a Ph.D. student. Welcome!",
      text: "Phil will work on bio-inspired soft materials with complex architectures." },
    { year: 2022, date: "August 26, 2022", title: "Tianyi's paper published in <i>Science Advances</i>.",
      text: "&ldquo;Topological defect-propelled swimming of nematic colloids&rdquo;",
      link: "https://doi.org/10.1126/sciadv.abn8176" },
    { year: 2022, date: "August 10, 2022", title: "Tianyi's paper published in <i>Advanced Functional Materials</i>.",
      text: "&ldquo;Nematic colloidal micro-robots as physically intelligent systems&rdquo;",
      link: "https://doi.org/10.1002/adfm.202205546" },
    { year: 2021, date: "Fall 2021", title: "Stephen Crane and Hoang Dinh join the team as Ph.D. students. Welcome!" },
    { year: 2021, date: "June 2, 2021", title: "Mehdi's paper published in <i>Physical Review Letters</i>.",
      text: "&ldquo;Interfacial flow around Brownian colloids&rdquo;",
      link: "https://doi.org/10.1103/PhysRevLett.126.228003" },
    { year: 2021, date: "Summer 2021", title: "Elaine Nagahara joins the team as a summer REU student. Welcome!",
      text: "Elaine&rsquo;s summer project: understanding the role of microenvironmental curvature on cholangiocyte behavior." },
    { year: 2021, date: "2021", title: "Jed-Joan receives an NSF Graduate Research Fellowship. Congratulations!",
      text: "Jed-Joan was named a 2021 NSF Graduate Research Fellow." },
    { year: 2021, date: "2021", title: "Professor Stebe elected to the National Academy of Engineering. Congratulations!",
      text: "For contributions to understanding of nonequilibrium processes at soft matter interfaces.",
      link: "https://www.nae.edu/248886/Dr-Kathleen-J-Stebe" },
    { year: 2018, date: "September 21, 2018", title: "Yimin's paper published in <i>Nature Communications</i>.",
      text: "&ldquo;Tunable colloid trajectories in nematic liquid crystals near wavy walls&rdquo;",
      link: "https://www.nature.com/articles/s41467-018-06054-y" },
    { year: 2018, date: "Summer 2018", title: "Yimin gives an invited Distinguished Young Scholars Seminar at the University of Washington.",
      text: "Yimin presented her research on colloids in nematic liquid crystals." },
    { year: 2017, date: "November 1, 2017", title: "Martin's paper published in <i>Nature Communications</i>.",
      text: "&ldquo;Multifunctional nanocomposite hollow fiber membranes by solvent transfer induced phase separation&rdquo;",
      link: "https://www.nature.com/articles/s41467-017-01409-3" },
    { year: 2017, date: "November 1, 2017", title: "Lisa's paper published in <i>Physical Review X</i>.",
      text: "&ldquo;Change in stripes for cholesteric shells via anchoring in moderation&rdquo;",
      link: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.7.041029" },
    { year: 2017, date: "September 2017", title: "Nathan's paper published in <i>Science Advances</i>.",
      text: "&ldquo;Curvature and Rho activation differentially control the alignment of cells and stress fibers&rdquo;",
      link: "http://advances.sciencemag.org/content/3/9/e1700150" },
    { year: 2016, date: "December 30, 2016", title: "Ningwei's paper published in <i>Langmuir</i>.",
      text: "&ldquo;Curvature-driven migration of colloids on tense lipid bilayers&rdquo;",
      link: "https://doi.org/10.1021/acs.langmuir.6b03406" },
    { year: 2016, date: "December 2016", title: "Holiday party at Professor Stebe's house.",
      text: "The group, friends and families gathered to celebrate the holidays." },
    { year: 2016, date: "October 2016", title: "Clickable Janus particle paper featured in <i>Nature Chemistry</i> News &amp; Views.",
      text: "&ldquo;Nanomaterials: Two sides to every particle&rdquo;",
      link: "http://www.nature.com/nchem/journal/v8/n11/full/nchem.2658.html" },
    { year: 2016, date: "October 2016", title: "Professor Stebe hosts engineers from Honeywell and the Society of Women Engineers.",
      text: "A tour of Penn&rsquo;s soft matter research." },
    { year: 2016, date: "July 2016", title: "Yimin's paper featured on the cover of <i>Soft Matter</i>.",
      text: "&ldquo;Experimental realization of the &lsquo;lock-and-key&rsquo; mechanism in liquid crystals&rdquo;",
      link: "http://pubs.rsc.org/en/content/articlelanding/2016/sm/c6sm00401f" },
    { year: 2016, date: "July 2016", title: "Iris and Denise win the Best Student Paper Award at MARSS 2016. Congratulations!",
      text: "&ldquo;Directed micro assembly of passive particles at fluid interface using magnetic robots&rdquo;" },
    { year: 2016, date: "July 2016", title: "Martin's &ldquo;Inverted Cheerios Effect&rdquo; video featured in the <i>New York Times</i>.",
      text: "Cheerios-style attraction, turned upside down.",
      link: "http://www.nytimes.com/2016/07/14/science/inverted-cheerios-effect-returns-physics-to-the-breakfast-table.html" },
    { year: 2016, date: "June 2016", title: "Lisa's paper featured on the cover of <i>PNAS</i>.",
      text: "&ldquo;Lassoing saddle-splay: geometrical control of topological defects&rdquo;",
      link: "http://www.pnas.org/content/113/26/7106.abstract" },
    { year: 2016, date: "June 2016", title: "Bijel work with the Lee lab featured in Penn News.",
      text: "An easier way to make bijels, a complex new form of liquid matter.",
      link: "https://news.upenn.edu/news/penn-team-devises-easier-way-make-bijels-complex-new-form-liquid-matter" },
    { year: 2016, date: "April 2016", title: "The lab hosts high school students for Women in Computer Science Day.",
      text: "Graduate students led lab tours for two groups of students." },
    { year: 2015, date: "May 2015", title: "Francesca and Mohamed's liquid crystal compound lenses featured in Penn News.",
      text: "Liquid crystal lenses that work like insect eyes.",
      link: "http://www.upenn.edu/pennnews/news/penn-researchers-develop-liquid-crystal-based-compound-lenses-work-insect-eyes" },
    { year: 2014, date: "2014", title: "Iris's image wins the Best Artistic Award at the NBIC NanoDay image contest. Congratulations!",
      text: "A smectic liquid crystal texture that resembles woven textiles." },
    { year: 2014, date: "August 2014", title: "Alumna Dr. Van Truskett receives the AIChE Industrial Research &amp; Development Award. Congratulations!",
      text: "For her work on Jet and Flash Imprint Lithography.",
      link: "http://www.che.utexas.edu/2014/08/26/alumna-van-truskett-receives-aiche-industrial-research-development-award/" },
    { year: 2014, date: "June 2014", title: "Liana named a Gulf of Mexico Research Initiative Scholar. Congratulations!",
      text: "Recognized for her oil spill research with the DROPPS Consortium." },
    { year: 2014, date: "April 2014", title: "Lu successfully defends thesis",
      text: "Congratulations, Dr. Yao!" },
    { year: 2014, date: "March 2014", title: "Mohamed's liquid crystal defects paper featured by SPIE.",
      text: "&ldquo;Controlling liquid crystal defects&rdquo;",
      link: "http://spie.org/x106389.xml" },
    { year: 2012, date: "November 2012", title: "Mohamed's paper accepted in <i>Liquid Crystals</i>.",
      text: "&ldquo;Micro-bullet assembly: interactions of oriented dipoles in confined nematic liquid crystal&rdquo;",
      link: "http://www.tandfonline.com/doi/full/10.1080/02678292.2012.755223" },
    { year: 2012, date: "November 2012", title: "Lu's paper accepted in <i>Soft Matter</i>.",
      text: "&ldquo;Near field capillary repulsion&rdquo;",
      link: "http://pubs.rsc.org/en/content/articlelanding/2013/SM/C2SM27020J" },
    { year: 2012, date: "September 2012", title: "Review featured on the cover of <i>Journal of Colloid and Interface Science</i>.",
      text: "&ldquo;Nanoparticles at fluid interfaces: exploiting capping ligands to control adsorption, stability and dynamics&rdquo;",
      link: "http://www.sciencedirect.com/science/article/pii/S0021979712008235" },
    { year: 2012, date: "August 2012", title: "PNAS paper on capillary migration of rod-like particles featured on Phys.org.",
      text: "&ldquo;Curvature-driven capillary migration and assembly of rod-like particles&rdquo;",
      link: "http://www.pnas.org/content/early/2011/12/15/1116344108.abstract" }
];

function newsCard(n) {
    return '<div class="news-card">' +
        '<span class="news-date">' + n.date + '</span>' +
        '<h3>' + n.title + '</h3>' +
        (n.text ? '<p>' + n.text + '</p>' : '') +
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
