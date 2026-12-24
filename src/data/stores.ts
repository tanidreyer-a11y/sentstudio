// Every physical Scent Studio store. Add a new branch here and the contact page,
// about page and footer pick it up. Also add it to the JSON-LD in index.html.
export interface StoreLocation {
  id: string;
  name: string;
  /** Address lines as shown on the site. */
  lines: string[];
  directionsUrl: string;
  mapEmbedUrl: string;
}

const RIVERVIEW_QUERY = encodeURIComponent(
  "Riverview Shopping Centre, Krugerrand Road and Florin Road, Wilgeheuwel, Roodepoort",
);

export const STORES: StoreLocation[] = [
  {
    id: "flora-centre",
    name: "Flora Shopping Centre",
    lines: ["Corner Ontdekkers & Conrad St", "Florida North, Roodepoort, 1709"],
    directionsUrl: "https://maps.app.goo.gl/PQxRkSyJEw81wPbZ6",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3580.1!2d27.9095!3d-26.1712!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950a1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sFlora%20Shopping%20Centre%2C%20Conrad%20St%20%26%20Ontdekkers%20Rd%2C%20Florida%20North%2C%20Roodepoort!5e0!3m2!1sen!2sza!4v1700000000000",
  },
  {
    id: "riverview",
    name: "Riverview Shopping Centre",
    lines: ["Shop 1, Corner Krugerrand & Florin Road", "Wilgeheuwel, Roodepoort, 1739"],
    directionsUrl: `https://www.google.com/maps/search/?api=1&query=${RIVERVIEW_QUERY}`,
    mapEmbedUrl: `https://www.google.com/maps?q=${RIVERVIEW_QUERY}&output=embed`,
  },
];
