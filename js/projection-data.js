// Données des projections - Facilement modifiable
// Structure pour chaque projection :
// {
//   region: "nom-de-la-region", // identifiant de la région (hauts-de-france, normandie, etc.)
//   lieu: "Nom du lieu",
//   ville: "Ville",
//   date: "JJ/MM/AAAA",
//   horaire: "HH:MM",
//   lien: "https://..."
// }

// 'ile-de-france'
// 'hauts-de-france'
// 'normandie'
// 'bretagne'
// 'pays-de-la-loire'
// 'centre'
// 'grand-est'
// 'bourgogne'
// 'auvergne'
// 'nouvelle-aquitaine'
// 'occitanie'
// 'paca'

const projectionsData = {
    // Projections à venir
    upcoming: [  
         {
            region: "occitanie",
            lieu: "Festival La Roue Tourne",
            ville: "Roques",
            date: "Du 26 au 28 février 2027",
            horaire: "[Horaire à définir]",
            lien: "https://www.festival-larouetourne.org/"
        },  
        
        {
            region: "pays-de-la-loire",
            lieu: "Festival Envie de Demain - Cinéma Vaillant",
            ville: "Vertou",
            date: "13/03/2027",
            horaire: "20:00",
            lien: "https://www.icipourdemain.fr/fr/festival-envie-de-demain"
        },  
        
        // Exemple de projection à ajouter :
        // {
        //     region: "grand-est",
        //     lieu: "Family Cinéma",
        //     ville: "Saint-Just Saint-Rambert",
        //     date: "07/05/2026",
        //     horaire: "20:00",
        //     lien: "https://family-cinema.com/"
        // },  
        
         
        {
            region: "bretagne",
            lieu: "Tiers Lieu Moustik Utopique",
            ville: "Séné",
            date: "30/01/2027",
            horaire: "16:00",
            lien: "https://moustikutopique-paheko.kaz.bzh/"
        },
                {
            region: "bretagne",
            lieu: "Cinéma Arvor",
            ville: "Rennes",
            date: "11/02/2026",
            horaire: "19:15",
            lien: "https://www.cinema-arvor.fr/"
        },
    
         {
            region: "auvergne",
            lieu: "Cinéma Le Zola",
            ville: "Villeurbanne",
            date: "11/01/2027",
            horaire: "20:30",
            lien: "https://www.ticketingcine.com/cine/JTYPIBYJ.html#movie_0SPHD"
        },
       
        {
            region: "auvergne",
            lieu: "Cinéma Fellini",
            ville: "Villefontaine",
            date: "05/02/2027",
            horaire: "20:00",
            lien: "https://www.cinefellini.fr/#home"
        },
        {
            region: "auvergne",
            lieu: "Ciné Meyzieu",
            ville: "Meyzieu",
            date: "06/02/2027",
            horaire: "20:00",
            lien: "https://www.cinemeyzieu.fr/#home"
        },
        {
            region: "auvergne",
            lieu: "Ciné Pilat",
            ville: "Pélussin",
            date: "07/03/2027",
            horaire: "16:00",
            lien: "https://www.culture-pilatrhodanien.fr/cinepilat"
        },
         {
            region: "auvergne",
            lieu: "Festival Curieux Voyageurs",
            ville: "Saint-Etienne",
            date: "du 19 au 21/03/2027",
            horaire: "[Horaire à définir]",
            lien: "https://www.curieuxvoyageurs.com/"
        },
            {
            region: "auvergne",
            lieu: "Vél'Osons Festival",
            ville: "Chambéry",
            date: "du 02 au 04/04/2027",
            horaire: "[Horaire à définir]",
            lien: "https://velosons.rouelibre.net/"
        },
           {
            region: "bourgogne",
            lieu: "Cinéma Mégarama Beaux-Arts",
            ville: "Besançon",
            date: "15/01/2027",
            horaire: "20:30",
            lien: "https://beaux-arts.megarama.fr/#home"
        }
        // PAS DE VIRGULE AU DERNIER
    ],
    
    // Exemple de Projections passées
    
    past: [
        {
            lieu: "Festival \"Vélo in Paris\"",
            ville: "Porte de Vincennes / Paris (75)",
            date: "25/04/2026"
        },
        {
            lieu: "Family Cinéma",
            ville: "Saint-Just Saint-Rambert / Loire (42)",
            date: "07/05/2026"
        },
        {
            lieu: "Cinéma Le Concorde",
            ville: "Nantes / Loire-Atlantique (44)",
            date: "19/05/2026"
        },
        {
            lieu: "Bar Embarcadère",
            ville: "Lorient / Morbihan (56)",
            date: "20/05/2026"
        },
        {
            lieu: "Cinéma Le Méliès",
            ville: "Saint-Etienne / Loire (42)",
            date: "28/05/2026"
        },
         {
            lieu: "MJC Ciné 113",
            ville: "Castanet-Tolosan / Haute-Garonne (31)",
            date: "11/06/2026"
        },
      {
            lieu: "Cinéma La Lanterne",
            ville: "Bègles / Gironde (33)",
            date: "24/06/2026"
        },
     {
            lieu: "Cinéma REX",
            ville: "Montbrison / Loire (42)",
            date: "05/08/2026"
        },
         {
            lieu: "Klub Cinéma",
            ville: "Metz / Moselle (57)",
            date: "08/09/2026"
        },
        {
            lieu: "Cinéma Concorde",
            ville: "Pont-à-Mousson / Meurthe et Moselle (54)",
            date: "09/09/2026 et 23/10/2026"
        },
        {
            lieu: "Centre Culturel Les Arcs",
            ville: "Quéven / Morbihan (56)",
            date: "16/09/2026"
        },  
        {
            lieu: "Cinéma Espace Renoir",
            ville: "Roanne / Loire (42)",
            date: "18/09/2026"
        },
         {
            lieu: "Bar associatif L'éléphant Rose",
            ville: "Pont-Scorff / Morbihan (56)",
            date: "20/09/2026"
        },
             {
            lieu: "Cinéma La Bobine",
            ville: "Quimperlé / Finistère (29)",
            date: "21/09/2026"
        },
             {
            lieu: "Cinéma Saint-Michel",
            ville: "Liffré / Ille-et-Vilaine (35)",
            date: "22/09/2026"
        },
             {
            lieu: "Salle de convivialité - Tribune Henri Michel",
            ville: "Basse-Goulaine / Loire-Atlantique (44)",
            date: "25/09/2026"
        },
             {
            lieu: "Foyer Cinéma",
            ville: "Saint-Symphorien-sur-Coise / Rhône (69)",
            date: "25/09/2026"
        },
             {
            lieu: "Festival Du bout de la rue au bout du monde",
            ville: "Colmar / Haut-Rhin (68)",
            date: "03/10/2026"
        },
        {
            lieu: "Cinéma Le Foyer",
            ville: "Bourg-Argental / Loire (42)",
            date: "11/10/2026"
        }, 
        {
            lieu: "Cinéma Le Club",
            ville: "Grenoble / Isère (38)",
            date: "14/10/2026"
        },
         {
            lieu: "Cinéma de Noiregoutte",
            ville: "Plainfaing / Vosges (88)",
            date: "25/10/2026"
        },
        {
            lieu: "Foyer des jeunes Le Consulat",
            ville: "Le Puy-en-Velay / Haute-Loire (43)",
            date: "31/10/2026"
        },
         {
            lieu: "Cinéville",
            ville: "Lorient / Morbihan (56)",
            date: "05/11/2026"
        },
        {
            lieu: "Festival Périple & Cie",
            ville: "Charnay-lès-Mâcon / Saône-et-Loire (71)",
            date: "15/11/2026"
        },
                {
            lieu: "Cinéville Savenay",
            ville: "Savenay / Loire-Atlantique (44)",
            date: "19/11/2026"
        },
        {
            lieu: "Cinéma Ti Hanok",
            ville: "Auray / Morbihan (56)",
            date: "04/12/2026"
        },
         {
            lieu: "Cinéma Le Colisée",
            ville: "Saint-Galmier / Loire (42)",
            date: "12/12/2026"
        }
    
    // PAS DE VIRGULE AU DERNIER
        
    ]
};
