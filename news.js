/*
 * All group news, newest first.
 * To add an item, copy one entry and paste it at the TOP of the list.
 *   date:  shown on the card, e.g. "2026" or "July 2025"
 *   year:  used to group items on the News page
 *   title: the headline, e.g. "Hashir joins the group"
 *   text:  one or two sentences (optional)
 *   link:  a URL to read more (optional)
 * The home page shows the first 6 items; the News page shows them all.
 */
const NEWS = [
    { year: 2026, date: "2026", title: "Jacky's paper published in <i>PNAS</i>",
      text: "A sweeping twist defect acts as a topological flagellum that enhances colloid translation in nematic liquid crystals.",
      link: "https://doi.org/10.1073/pnas.2618414123" },
    { year: 2026, date: "2026", title: "Ivy's paper published in <i>ACS Applied Materials &amp; Interfaces</i>",
      text: "pH-tunable, ligand-free selective separation of rare earth elements using silica nanoparticles.",
      link: "https://doi.org/10.1021/acsami.5c20869" },
    { year: 2026, date: "2026", title: "Oluwafemi's paper published in <i>Advanced Materials Interfaces</i>",
      text: "Magnetically actuated drops-on-stilts microrobots for transport and delivery of hydrophobic cargo.",
      link: "https://doi.org/10.1002/admi.70508" },
    { year: 2026, date: "2026", title: "Patent granted for reconfigurable metasurfaces",
      text: "U.S. Patent 12,619,003 covers multistable elastic pixel (MEP)-based reversibly reconfigurable metasurfaces, with Jed-Joan Edziah and Tianyi Yao among the inventors." },
    { year: 2025, date: "Fall 2025", title: "Irene joins the group",
      text: "Ting Yu (Irene) Chen joins as a Ph.D. student, working on stimuli-responsive neuron-inspired droplets." },
    { year: 2025, date: "July 2025", title: "Hashir joins the group",
      text: "Dr. Hashir Gauri joins as a postdoctoral researcher, working on rare earth element recovery." },
    { year: 2025, date: "2025", title: "Phil's paper published in <i>Small</i>",
      text: "3D printing of bicontinuous nanoparticle-stabilized emulsion gels via co-solvent removal." },
    { year: 2025, date: "2025", title: "Lanthanide-binding tag peptide paper published in <i>ACS Nano</i>",
      text: "Supramolecular assembly of lanthanide-binding tag peptides for aqueous separation of rare earth elements." },
    { year: 2025, date: "2025", title: "Two patents granted",
      text: "U.S. Patents 12,351,712 (bijels and methods of making the same) and 12,330,127 (aqueous multiphase systems containing microcapsules)." },
    { year: 2024, date: "Fall 2024", title: "Hrishabh joins the group",
      text: "Hrishabh Singh joins as a Ph.D. student, working on computational design of metal binders." },
    { year: 2024, date: "2024", title: "Peptide surfactant paper published in <i>PNAS</i>",
      text: "Lanthanide binding peptide surfactants at air–aqueous interfaces for interfacial separation of rare earth elements." },
    { year: 2024, date: "2024", title: "Stephen's paper published in <i>Soft Matter</i>",
      text: "Interfacial rheology of lanthanide binding peptide surfactants at the air–water interface." },
    { year: 2024, date: "2024", title: "Jiayi's paper published in <i>Soft Matter</i>",
      text: "Swimmers at interfaces enhance interfacial transport." },
    { year: 2024, date: "2024", title: "Neha's paper published in <i>The Journal of Chemical Physics</i>",
      text: "Nonmonotonic polymer translocation kinetics through nanopores under changing surface–polymer interactions." },
    { year: 2023, date: "Fall 2023", title: "Gabriela joins the group",
      text: "Gabriela Gomez-Dopazo joins as a Ph.D. student, working on bicontinuous interfacially jammed emulsion gels." },
    { year: 2023, date: "June 2023", title: "Woojin joins the group",
      text: "Dr. Woojin Jung joins as a postdoctoral researcher." },
    { year: 2023, date: "2023", title: "Tiancheng's papers published in <i>ACS Applied Materials &amp; Interfaces</i> and <i>Materials Horizons</i>",
      text: "Bioinspired switchable passive daytime radiative cooling coatings, and bicontinuous interfacially jammed emulsion gels with sub-micrometer domains." },
    { year: 2022, date: "Fall 2022", title: "Phil joins the group",
      text: "Phil Iaccarino joins as a Ph.D. student, working on bio-inspired soft materials with complex architectures." },
    { year: 2022, date: "2022", title: "Tianyi's papers published in <i>Science Advances</i> and <i>Advanced Functional Materials</i>",
      text: "Topological defect-propelled swimming of nematic colloids, and nematic colloidal micro-robots as physically intelligent systems." },
    { year: 2022, date: "2022", title: "Wilfredo's paper published in <i>ACS Nano</i>",
      text: "Ionic strength-dependent assembly of polyelectrolyte-nanoparticle membranes via interfacial complexation at a water-water interface." },
    { year: 2021, date: "2021", title: "Professor Stebe elected to the National Academy of Engineering",
      text: "For contributions to understanding of nonequilibrium processes at soft matter interfaces and their impact on new technologies.",
      link: "https://www.nae.edu/248886/Dr-Kathleen-J-Stebe" },
    { year: 2021, date: "2021", title: "Jed-Joan receives an NSF Graduate Research Fellowship",
      link: "https://www.bme.columbia.edu/news/31-columbia-engineers-named-nsf-graduate-research-fellows" },
    { year: 2021, date: "Fall 2021", title: "Stephen and Hoang join the group",
      text: "Stephen Crane and Hoang Dinh join as Ph.D. students." },
    { year: 2021, date: "2021", title: "Mehdi's paper published in <i>Physical Review Letters</i>",
      text: "Interfacial flow around Brownian colloids." },
    { year: 2021, date: "Summer 2021", title: "Elaine joins the group for a summer REU",
      text: "Elaine Nagahara (JHU '23) joins through the Center for Engineering MechanoBiology, in collaboration with Dr. Rebecca Wells' group, and presents her work at the Biomedical Engineering Society conference." },
    { year: 2018, date: "Fall 2018", title: "Yimin's paper published in <i>Nature Communications</i>",
      text: "Fields generated by a liquid crystalline environment make a simple glass particle follow sophisticated trajectories, a new kind of microrobotics.",
      link: "https://www.nature.com/articles/s41467-018-06054-y" },
    { year: 2018, date: "Summer 2018", title: "Lisa joins the Simons Society of Fellows",
      text: "Dr. Lisa Tran becomes a Simons Junior Fellow in August 2018, and joins the Department of Physics at Bryn Mawr College as an assistant professor in August 2019." },
    { year: 2018, date: "Summer 2018", title: "Yimin gives a Distinguished Young Scholars Seminar",
      text: "Yimin Luo is invited to present her research at the University of Washington.",
      link: "http://depts.washington.edu/dyss/" },
    { year: 2017, date: "November 2017", title: "Martin's paper published in <i>Nature Communications</i>",
      text: "Filtration membranes that use functional nanoparticles to prevent slime build-up.",
      link: "https://www.nature.com/articles/s41467-017-01409-3" },
    { year: 2017, date: "November 2017", title: "Lisa's paper published in <i>Physical Review X</i>",
      text: "Controlling liquid crystal patterns at the nanoscale, with changes visible without a microscope.",
      link: "https://journals.aps.org/prx/abstract/10.1103/PhysRevX.7.041029" },
    { year: 2017, date: "October 2017", title: "Nathan's paper published in <i>Science Advances</i>",
      text: "Geometry plays an important role in how cells behave.",
      link: "http://advances.sciencemag.org/content/3/9/e1700150" },
    { year: 2017, date: "Fall 2017", title: "Tagbo joins the University of Pittsburgh",
      text: "Dr. Tagbo Niepa becomes an assistant professor of Chemical and Petroleum Engineering." },
    { year: 2017, date: "Fall 2017", title: "Laura joins the University of Massachusetts Amherst",
      text: "Dr. Laura Bradley becomes an assistant professor of Polymer Science and Engineering." },
    { year: 2017, date: "January 2017", title: "Curvature-driven migration of colloids published in <i>Langmuir</i>",
      text: "Janus microparticles on tense lipid bilayers migrate along curvature gradients.",
      link: "http://pubs.acs.org/doi/abs/10.1021/acs.langmuir.6b03406" },
    { year: 2016, date: "December 2016", title: "Holiday gathering",
      text: "The Stebe Group, friends and families gather for a holiday party at Professor Stebe's house." },
    { year: 2016, date: "November 2016", title: "Francesca joins Johns Hopkins University",
      text: "Dr. Francesca Serra becomes an assistant professor of Physics and Astronomy." },
    { year: 2016, date: "October 2016", title: "Clickable Janus particles featured in <i>Nature Chemistry</i> News &amp; Views",
      link: "http://www.nature.com/nchem/journal/v8/n11/full/nchem.2658.html" },
    { year: 2016, date: "October 2016", title: "Honeywell and Society of Women Engineers visit",
      text: "Professor Stebe describes Penn's soft matter research portfolio to groups of engineers from Honeywell." },
    { year: 2016, date: "September 2016", title: "Martin joins Rowan University",
      text: "Dr. Martin F. Haase becomes an assistant professor of Chemical Engineering." },
    { year: 2016, date: "July 2016", title: "Yimin's paper featured on the cover of <i>Soft Matter</i>",
      text: "Experimental realization of the \"lock-and-key\" mechanism in liquid crystals.",
      link: "http://pubs.rsc.org/en/content/articlelanding/2016/sm/c6sm00401f" },
    { year: 2016, date: "July 2016", title: "Best Student Paper Award at MARSS 2016",
      text: "\"Directed micro assembly of passive particles at fluid interface using magnetic robots\" by D. Wong, I.B. Liu, E.B. Steager, K.J. Stebe and V. Kumar." },
    { year: 2016, date: "July 2016", title: "\"Inverted Cheerios Effect\" featured in the <i>New York Times</i>",
      text: "Martin Haase's video of the inverted Cheerios effect.",
      link: "http://www.nytimes.com/2016/07/14/science/inverted-cheerios-effect-returns-physics-to-the-breakfast-table.html" },
    { year: 2016, date: "June 2016", title: "Lisa's paper featured on the cover of <i>PNAS</i>",
      text: "Lassoing saddle-splay: geometrical control of topological defects.",
      link: "http://www.pnas.org/content/113/26/7106.abstract" },
    { year: 2016, date: "June 2016", title: "A new way to make bijels",
      text: "The Stebe and Lee labs design solvent transfer-induced phase separation (STRIPS) to continuously make asymmetric and hierarchical bijels.",
      link: "https://news.upenn.edu/news/penn-team-devises-easier-way-make-bijels-complex-new-form-liquid-matter" },
    { year: 2016, date: "April 2016", title: "Women in Computer Science Day",
      text: "High school students visit the lab, with graduate students giving lab tours." },
    { year: 2016, date: "March 2016", title: "Magnetic robots for micro-assembly",
      text: "Iris Liu and Denise Wong, with Professor Vijay Kumar's group, use a magnetic robot to shape a fluid interface and collect passive particles.",
      link: "https://www.youtube.com/watch?v=5qOWN9MZKjo" },
    { year: 2015, date: "May 2015", title: "Liquid crystal compound lenses inspired by insect eyes",
      text: "Francesca Serra and Mohamed Amine Gharbi create microlens arrays organized in a flower-like texture.",
      link: "http://www.upenn.edu/pennnews/news/penn-researchers-develop-liquid-crystal-based-compound-lenses-work-insect-eyes" },
    { year: 2014, date: "2014", title: "\"Best Artistic Award\" at the NBIC NanoDay image contest",
      text: "A smectic liquid crystal image by Iris B. Liu, Yimin Luo, Francesca Serra, Mohamed A. Gharbi, Nathan D. Bade, Randall D. Kamien, Shu Yang and Kathleen J. Stebe." },
    { year: 2014, date: "August 2014", title: "Alumna Van Truskett receives the AIChE Industrial Research &amp; Development Award",
      link: "http://www.che.utexas.edu/2014/08/26/alumna-van-truskett-receives-aiche-industrial-research-development-award/" },
    { year: 2014, date: "August 2014", title: "Mohamed joins McGill University",
      text: "Dr. Mohamed Gharbi joins Prof. Mark Sutton and Prof. Linda Reven as a postdoctoral research fellow." },
    { year: 2014, date: "June 2014", title: "Liana named a GoMRI Scholar",
      text: "Liana Vaccari is recognized as a Gulf of Mexico Research Initiative Scholar for her oil spill research.",
      link: "http://gulfresearchinitiative.org/graduate-students-recognized-gomri-scholars-oil-spill-research/" },
    { year: 2014, date: "April 2014", title: "Lu joins the Dow Chemical Company",
      text: "Dr. Lu Yao defends his Ph.D. dissertation and joins Dow as a Senior Engineer." },
    { year: 2014, date: "March 2014", title: "Controlling liquid crystal defects featured by SPIE",
      text: "Smectic flower textures on curved surfaces could be used to create lenses.",
      link: "http://spie.org/x106389.xml" },
    { year: 2012, date: "November 2012", title: "Microbullet assembly paper accepted in <i>Liquid Crystals</i>",
      link: "http://www.tandfonline.com/doi/full/10.1080/02678292.2012.755223" },
    { year: 2012, date: "November 2012", title: "Lu's paper accepted in <i>Soft Matter</i>",
      text: "Near field capillary repulsion.",
      link: "http://pubs.rsc.org/en/content/articlelanding/2013/SM/C2SM27020J" },
    { year: 2012, date: "September 2012", title: "Review featured on the cover of <i>Journal of Colloid and Interface Science</i>",
      text: "Nanoparticles at fluid interfaces: exploiting capping ligands to control adsorption, stability and dynamics.",
      link: "http://www.sciencedirect.com/science/article/pii/S0021979712008235" },
    { year: 2012, date: "August 2012", title: "Capillary migration of rod-like particles featured on Phys.org",
      link: "http://www.pnas.org/content/early/2011/12/15/1116344108.abstract" }
];

function newsCard(n) {
    return '<div class="news-card">' +
        '<span class="news-date">' + n.date + '</span>' +
        '<h3>' + n.title + '</h3>' +
        (n.text ? '<p>' + n.text + '</p>' : '') +
        (n.link ? '<p class="news-link"><a href="' + n.link + '" target="_blank">Read more &rarr;</a></p>' : '') +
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
