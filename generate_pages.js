const fs = require('fs');
const path = require('path');

const templatePath = path.join(__dirname, 'whey-protein-concentrate-coffee-1-kg.html');
if (!fs.existsSync(templatePath)) {
  console.error('Template file whey-protein-concentrate-coffee-1-kg.html not found!');
  process.exit(1);
}

const templateContent = fs.readFileSync(templatePath, 'utf8');

// Custom nutrition facts HTML blocks
const chocolateIsolateNutritionHtml = `<ul>
                                  <li>Energy: 118 kcal (Per 35g) | 337.1 kcal (Per 100g)</li>
                                  <li>Protein: 27 g (Per 35g) | 77.1 g (Per 100g)</li>
                                  <li>Total Carbohydrate: 1.5 g (Per 35g) | 4.3 g (Per 100g)</li>
                                  <li>Total Sugar: 0.5 g (Per 35g) | 1.4 g (Per 100g)</li>
                                  <li>Added Sugar: 0 g (Per 35g) | 0.0 g (Per 100g)</li>
                                  <li>Total Fat: 0.5 g (Per 35g) | 1.4 g (Per 100g)</li>
                                  <li>Saturated Fatty Acid: 0.3 g (Per 35g) | 0.9 g (Per 100g)</li>
                                  <li>Trans Fat: 0 g (Per 35g) | 0.0 g (Per 100g)</li>
                                  <li>Cholesterol: 5 mg (Per 35g) | 14.3 mg (Per 100g)</li>
                                  <li>Sodium: 100 mg (Per 35g) | 285.7 mg (Per 100g)</li>
                                  <li>Potassium: 150 mg (Per 35g) | 428.6 mg (Per 100g)</li>
                                </ul>`;

const chocolateIsolateAminoHtml = `<p><strong>Branched Chain Amino Acids (BCAAs):</strong> Leucine: 2850 mg, Isoleucine:
                                  1425 mg, Valine: 1425 mg. Total BCAAs: 5.71 g.</p>
                                <p><strong>Essential Amino Acids (EAAs):</strong> Lysine: 2420 mg, Threonine: 1680 mg,
                                  Phenylalanine: 880 mg, Methionine: 510 mg, Histidine: 430 mg, Tryptophan: 420 mg.
                                  Total EAAs: 12.00 g.</p>
                                <p><strong>Non-Essential Amino Acids (NEAAs):</strong> Glutamic Acid: 3600 mg, Aspartic
                                  Acid: 2520 mg, Proline: 1330 mg, Serine: 1200 mg, Alanine: 1190 mg, Tyrosine: 830 mg,
                                  Cysteine: 490 mg, Arginine: 800 mg, Glycine: 510 mg. Total NEAAs: 12.40 g.</p>`;

const products = [
  {
    folder: 'whey-protein-concentrate-coffee-1-kg',
    name: 'Whey Protein Concentrate Coffee 1kg',
    filename: 'whey-protein-concentrate-coffee-1-kg.html',
    price: '2,499',
    flavor: 'Coffee',
    type: 'Concentrate',
    size: '1kg',
    ingredients: 'Whey Protein Concentrate, Milk Solids, Coffee Powder, Artificial flavour(coffee), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].'
  },
  {
    folder: 'whey-protein-concentrate-coffee-2-kg',
    name: 'Whey Protein Concentrate Coffee 2kg',
    filename: 'whey-protein-concentrate-coffee-2-kg.html',
    price: '4,499',
    flavor: 'Coffee',
    type: 'Concentrate',
    size: '2kg',
    ingredients: 'Whey Protein Concentrate, Milk Solids, Coffee Powder, Artificial flavour(coffee), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].'
  },
  {
    folder: 'whey-protein-concentrate-mawakulfi-1-kg',
    name: 'Whey Protein Concentrate Mawa Kulfi 1kg',
    filename: 'whey-protein-concentrate-mawakulfi-1-kg.html',
    price: '2,499',
    flavor: 'Mawa Kulfi',
    type: 'Concentrate',
    size: '1kg',
    ingredients: 'Whey Protein Concentrate, Milk Solids, Artificial Flavour (Mawa kulfi), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].'
  },
  {
    folder: 'whey-protein-concentrate-mawakulfi-2-kg',
    name: 'Whey Protein Concentrate Mawa Kulfi 2kg',
    filename: 'whey-protein-concentrate-mawakulfi-2-kg.html',
    price: '4,499',
    flavor: 'Mawa Kulfi',
    type: 'Concentrate',
    size: '2kg',
    ingredients: 'Whey Protein Concentrate, Milk Solids, Artificial Flavour (Mawa kulfi), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].'
  },
  {
    folder: 'whey-protein-isolate-chocolate-ice-cream-1-kg',
    name: 'Whey Protein Isolate Chocolate Ice Cream 1kg',
    filename: 'whey-protein-isolate-chocolate-ice-cream-1-kg.html',
    price: '3,199',
    flavor: 'Chocolate Ice Cream',
    type: 'Isolate',
    size: '1kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Cocoa Powder, Artificial Flavour(chocolate ice cream), Emulsifier [INS 322(i)], Digestive enzyme, Sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  },
  {
    folder: 'whey-protein-isolate-chocolate-ice-cream-2-kg',
    name: 'Whey Protein Isolate Chocolate Ice Cream 2kg',
    filename: 'whey-protein-isolate-chocolate-ice-cream-2-kg.html',
    price: '5,999',
    flavor: 'Chocolate Ice Cream',
    type: 'Isolate',
    size: '2kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Cocoa Powder, Artificial Flavour(chocolate ice cream), Emulsifier [INS 322(i)], Digestive enzyme, Sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  },
  {
    folder: 'whey-protein-isolate-coffee-1-kg',
    name: 'Whey Protein Isolate Coffee 1kg',
    filename: 'whey-protein-isolate-coffee-1-kg.html',
    price: '3,199',
    flavor: 'Coffee',
    type: 'Isolate',
    size: '1kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Coffee Powder, Artificial flavour(coffee), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  },
  {
    folder: 'whey-protein-isolate-coffee-2-kg',
    name: 'Whey Protein Isolate Coffee 2kg',
    filename: 'whey-protein-isolate-coffee-2-kg.html',
    price: '5,999',
    flavor: 'Coffee',
    type: 'Isolate',
    size: '2kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Coffee Powder, Artificial flavour(coffee), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  },
  {
    folder: 'whey-protein-isolate-mawa-kulfi-1-kg',
    name: 'Whey Protein Isolate Mawa Kulfi 1kg',
    filename: 'whey-protein-isolate-mawa-kulfi-1-kg.html',
    price: '3,199',
    flavor: 'Mawa Kulfi',
    type: 'Isolate',
    size: '1kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Artificial Flavour (Mawa kulfi), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  },
  {
    folder: 'whey-protein-isolate-mawa-kulfi-2-kg',
    name: 'Whey Protein Isolate Mawa Kulfi 2kg',
    filename: 'whey-protein-isolate-mawa-kulfi-2-kg.html',
    price: '5,999',
    flavor: 'Mawa Kulfi',
    type: 'Isolate',
    size: '2kg',
    ingredients: 'Whey Protein Isolate, Milk Solids, Artificial Flavour (Mawa kulfi), Emulsifier [INS 322(i)], Digestive enzyme, sweetener [INS 955].',
    customNutritionFacts: chocolateIsolateNutritionHtml,
    customAminoAcids: chocolateIsolateAminoHtml
  }
];

// Map of old page filenames to new page filenames
const linkReplacementMap = {
  'whey-protein-concentrate-coffee-1kg.html': 'whey-protein-concentrate-coffee-1-kg.html',
  'whey-protein-concentrate-coffee-2kg.html': 'whey-protein-concentrate-coffee-2-kg.html',
  'whey-protein-concentrate-mawa-kulfi-1kg.html': 'whey-protein-concentrate-mawakulfi-1-kg.html',
  'whey-protein-concentrate-mawa-kulfi-2kg.html': 'whey-protein-concentrate-mawakulfi-2-kg.html',
  'whey-protein-isolate-chocolate-ice-cream-1kg.html': 'whey-protein-isolate-chocolate-ice-cream-1-kg.html',
  'whey-protein-isolate-chocolate-ice-cream-2kg.html': 'whey-protein-isolate-chocolate-ice-cream-2-kg.html',
  'whey-protein-isolate-coffee-1kg.html': 'whey-protein-isolate-coffee-1-kg.html',
  'whey-protein-isolate-coffee-2kg.html': 'whey-protein-isolate-coffee-2-kg.html',
  'whey-protein-isolate-mawa-kulfi-1kg.html': 'whey-protein-isolate-mawa-kulfi-1-kg.html',
  'whey-protein-isolate-mawa-kulfi-2kg.html': 'whey-protein-isolate-mawa-kulfi-2-kg.html'
};

// Also map direct variations
const directImageFolderReplacementMap = {
  'whey-protein-concentrate-mawa-kulfi-1-kg': 'whey-protein-concentrate-mawakulfi-1-kg',
  'whey-protein-concentrate-mawa-kulfi-2-kg': 'whey-protein-concentrate-mawakulfi-2-kg'
};

// Helper to replace all instances of a string
function replaceAll(str, find, replace) {
  return str.split(find).join(replace);
}

// Keep track of active filenames to prevent them from being cleaned up
const activeFilenames = new Set(products.map(p => p.filename));
activeFilenames.add('whey-protein-concentrate-coffee-1-kg.html'); // Template

products.forEach(p => {
  let content = templateContent;

  // 1. Replace titles and headers
  content = replaceAll(content, '<title>MyTrust Nutrition Whey Protein Concentrate Coffee 1kg</title>', `<title>MyTrust Nutrition ${p.name}</title>`);
  content = replaceAll(content, 'Whey Protein Concentrate Coffee 1kg', p.name);
  content = replaceAll(content, 'MyTrust Nutrition Whey Protein Concentrate Coffee delivers', `MyTrust Nutrition Whey Protein ${p.type} ${p.flavor} delivers`);
  content = replaceAll(content, 'Coffee flavor', `${p.flavor} flavor`);

  // 2. Replace Ingredients
  const coffeeIngredientsRegex = /Whey\s+Protein\s+Concentrate,\s+Milk\s+Solids,\s+Coffee\s+Powder,\s+Artificial\s+flavour\(coffee\),\s*Emulsifier\s+\[INS\s+322\(i\)\],\s+Digestive\s+enzyme,\s+sweetener\s+\[INS\s+955\]\./i;
  content = content.replace(coffeeIngredientsRegex, p.ingredients);

  // 3. Replace type: Concentrate vs Isolate
  if (p.type === 'Isolate') {
    // Replace text Concentrate -> Isolate
    content = replaceAll(content, 'Whey Protein Concentrate', 'Whey Protein Isolate');
    content = replaceAll(content, 'whey protein concentrate', 'whey protein isolate');
    
    if (p.customNutritionFacts) {
      // Replace only the specific nutrition facts ul block
      const targetBlockRegex = /<h4 class="text-blue">NUTRITION FACTS<\/h4>\s*<p><strong>Serving Size:<\/strong>[\s\S]*?<\/p>\s*<ul>[\s\S]*?Energy: 133\.72 kcal[\s\S]*?<\/ul>/;
      const servings = p.size === '2kg' ? '56' : '28';
      const replacementBlock = `<h4 class="text-blue">NUTRITION FACTS</h4>
                                <p><strong>Serving Size:</strong> 1 Level Scoop (~35 g) | <strong>Servings Per Container:</strong> ${servings}</p>
                                ${p.customNutritionFacts}`;
      content = content.replace(targetBlockRegex, replacementBlock);
    } else {
      // Nutrition Facts adjustments for Isolate (approximate values if not custom)
      content = replaceAll(content, '<li>Protein: 24 g (Per 35g) | 68.57 g (Per 100g)</li>', '<li>Protein: 26 g (Per 35g) | 74.28 g (Per 100g)</li>');
      content = replaceAll(content, '<li>Total Carbohydrate: 5.38 g (Per 35g) | 15.37 g (Per 100g)</li>', '<li>Total Carbohydrate: 1.20 g (Per 35g) | 3.43 g (Per 100g)</li>');
      content = replaceAll(content, '<li>Total Fat: 1.8 g (Per 35g) | 5.14 g (Per 100g)</li>', '<li>Total Fat: 0.6 g (Per 35g) | 1.71 g (Per 100g)</li>');
    }

    if (p.flavor === 'Chocolate Ice Cream' || p.flavor === 'Coffee' || p.flavor === 'Mawa Kulfi') {
      content = replaceAll(content, 'deliver 24g of high-quality protein', 'deliver 27g of high-quality protein');
    } else {
      content = replaceAll(content, 'deliver 24g of high-quality protein', 'deliver 26g of high-quality protein');
    }

    if (p.customAminoAcids) {
      // Replace amino acid text blocks
      const aminoSearchBlock = /<p><strong>Branched Chain Amino Acids[\s\S]*?<\/p>\s*<p><strong>Essential Amino Acids[\s\S]*?<\/p>\s*<p><strong>Non-Essential Amino Acids[\s\S]*?<\/p>/;
      content = content.replace(aminoSearchBlock, p.customAminoAcids);
    } else {
      // Approximate Amino acid adjustments for Isolate
      content = replaceAll(content, '2750 mg', '2980 mg');
      content = replaceAll(content, '1480 mg', '1600 mg');
      content = replaceAll(content, '2360 mg', '2560 mg');
      content = replaceAll(content, '1590 mg', '1720 mg');
      content = replaceAll(content, '860 mg', '930 mg');
      content = replaceAll(content, '500 mg', '540 mg');
      content = replaceAll(content, '430 mg', '460 mg');
      content = replaceAll(content, '410 mg', '440 mg');
      
      content = replaceAll(content, '3500 mg', '3790 mg');
      content = replaceAll(content, '2470 mg', '2670 mg');
      content = replaceAll(content, '1320 mg', '1430 mg');
      content = replaceAll(content, '1180 mg', '1280 mg');
      content = replaceAll(content, '820 mg', '890 mg');
      content = replaceAll(content, '480 mg', '520 mg');
      content = replaceAll(content, '600 mg', '650 mg');
      content = replaceAll(content, '400 mg', '430 mg');

      content = replaceAll(content, '5.71 g', '6.18 g');
      content = replaceAll(content, '11.86 g', '12.83 g');
      content = replaceAll(content, '11.95 g', '12.92 g');
    }
  }

  // 4. Replace Prices
  content = replaceAll(content, '2,499', p.price);

  // 5. Replace Image Paths (pointing to p.folder)
  content = replaceAll(content, 'whey-protein-concentrate-coffee-1-kg', p.folder);

  // 6. WhatsApp and customer details
  content = replaceAll(content, 'I would like to know more about Whey Protein Concentrate Coffee 1kg products.', `I would like to know more about ${p.name} products.`);

  // 7. Servings adjustments for 2kg
  if (p.size === '2kg') {
    content = replaceAll(content, 'Container:</strong> 28', 'Container:</strong> 56');
    content = replaceAll(content, 'SERVING 28', 'SERVING 56');
  }

  // 8. Replace links inside the navigation / footer of these generated pages to match new structure
  for (const [oldLink, newLink] of Object.entries(linkReplacementMap)) {
    content = replaceAll(content, `href="${oldLink}"`, `href="${newLink}"`);
  }
  for (const [oldFolder, newFolder] of Object.entries(directImageFolderReplacementMap)) {
    content = replaceAll(content, oldFolder, newFolder);
  }

  // 9. Write destination page
  const destPath = path.join(__dirname, p.filename);
  fs.writeFileSync(destPath, content, 'utf8');
  console.log(`Generated: ${p.filename}`);
});

// Post-processing: Replace brand name & update product links in key listing/content pages
const keyFiles = ['index.html', 'products.html', 'about-us.html', 'contact-us.html'];
keyFiles.forEach(fileName => {
  const filePath = path.join(__dirname, fileName);
  if (fs.existsSync(filePath)) {
    let fileContent = fs.readFileSync(filePath, 'utf8');
    
    // Replace brand names
    fileContent = replaceAll(fileContent, 'MR Nutrition', 'MyTrust Nutrition');
    fileContent = replaceAll(fileContent, 'MR NUTRITION', 'MYTRUST NUTRITION');
    fileContent = replaceAll(fileContent, 'Foodspring', 'MyTrust Nutrition');
    
    // Replace outdated product page links with the folder-matching filenames
    for (const [oldLink, newLink] of Object.entries(linkReplacementMap)) {
      fileContent = replaceAll(fileContent, `href="${oldLink}"`, `href="${newLink}"`);
    }

    // Replace outdated image directory names
    for (const [oldFolder, newFolder] of Object.entries(directImageFolderReplacementMap)) {
      fileContent = replaceAll(fileContent, oldFolder, newFolder);
    }
    
    fs.writeFileSync(filePath, fileContent, 'utf8');
    console.log(`Updated brand names and links in: ${fileName}`);
  }
});

// Clean up unused/outdated generated product html files
console.log('Cleaning up obsolete HTML files...');
const filesInRoot = fs.readdirSync(__dirname);
filesInRoot.forEach(file => {
  if (file.startsWith('whey-protein-') && file.endsWith('.html')) {
    if (!activeFilenames.has(file)) {
      const filePath = path.join(__dirname, file);
      fs.unlinkSync(filePath);
      console.log(`Removed obsolete file: ${file}`);
    }
  }
});

console.log('All detailed pages generated, brand names/links updated, and obsolete pages cleaned up successfully!');
