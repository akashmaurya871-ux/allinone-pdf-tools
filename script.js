const base='https://pdf.pi7.org/';
const groups=[
 ['Compress PDF',[
  ['PDF Compressor (Keeps Text)','Make a PDF smaller while every word stays selectable. Runs in your browser.','pdf-compressor'],
  ['Resize PDF in KB','Shrink a PDF to the exact KB a form or portal asks for.','pdf-resize-in-kb'],
  ['Increase PDF Size','Make a PDF bigger, to 100KB, 500KB, 1MB or any size a form needs.','increase-pdf-size']]],
 ['Merge & Split PDF',[
  ['Merge PDFs (Rearrange & Remove Pages)','Join PDFs into one file, then reorder or remove pages.','merge-pdf'],
  ['Merge & Compress PDF','Join several PDFs and shrink the result to an exact size in one go.','merge-and-compress-pdf'],
  ['Merge PDFs and Images','Combine PDFs and JPG photos into one PDF, in any order.','merge-pdf-and-jpeg'],
  ['Split PDF','Split a PDF into pages, ranges or sizes, in your browser.','split-pdf']]],
 ['Convert to PDF',[
  ['Word to PDF','Turn .docx, .doc, .odt or .rtf files into clean PDFs, up to 6 at once.','word-to-pdf'],
  ['PowerPoint to PDF','Convert PowerPoint slides to PDF on your device. Nothing is uploaded.','ppt-to-pdf'],
  ['Excel to PDF','Convert Excel sheets to PDF with all the columns fitted on the page. Nothing is uploaded.','excel-to-pdf'],
  ['Text to PDF','Type or paste text and get a PDF with your font, page size and margins.','text-to-pdf'],
  ['EPUB to PDF Converter','Turn an EPUB ebook into a printable PDF with the page size and font you pick.','epub-to-pdf'],
  ['PPT Viewer','Open and present PowerPoint files online without PowerPoint.','ppt-viewer']]],
 ['Convert from PDF',[
  ['Convert PDF To Word','Convert a PDF to an editable Word file, free and with no watermark.','pdf-to-word'],
  ['Convert PDF To JPG','Save PDF pages as high-quality JPG images, or pull out the images inside.','pdf-to-jpg'],
  ['PDF to Excel','Turn PDF tables into rows and columns you can sort and add up.','pdf-to-excel'],
  ['PDF to Text','Copy or download the text of a PDF. Scanned pages are read too.','pdf-to-text'],
  ['PDF to EPUB Converter','Turn one or more PDFs into an ebook for your reader.','pdf-to-epub'],
  ['OCR PDF','Make a scanned PDF searchable and copyable, in 110+ languages.','ocr-pdf'],
  ['Count Words in PDF','Count the words and characters of a PDF.','count-words-in-pdf']]],
 ['Edit, Sign & Fill PDF',[
  ['Edit PDF Online','Edit text and images, add or remove pages, sign, and add links.','pdf-editor'],
  ['Sign PDF','Draw, type or upload your signature and place it on any PDF.','sign-pdf'],
  ['Fill PDF Form','Type into the fields, tick boxes and sign, then download the filled form.','fill-pdf-form'],
  ['Add Image to PDF','Place a photo, logo or stamp on any page, resize it and set its opacity.','add-image-to-pdf'],
  ['PDF Highlighter','Highlight text in a PDF in the color you choose.','highlight-pdf'],
  ['PDF Redactor','Black out text or images so they are removed for good, not just covered.','redact-pdf'],
  ['PDF Watermark','Stamp text or an image across your pages, with a live preview.','watermark-pdf'],
  ['PDF Contrast Editor','Brighten faded scans, sharpen dim text, or make a PDF grayscale.','pdf-contrast-editor'],
  ['PDF to Black and White','Grayscale or pure black and white, all pages or some.','pdf-to-black-and-white']]],
 ['Organize PDF Pages',[
  ['Rearrange PDF Pages','Put the pages of a PDF in a new order, then save.','rearrange-pdf-pages'],
  ['Delete PDF Pages','Delete the pages you do not need from a PDF.','remove-pdf-page'],
  ['Rotate PDF','Turn one page or the whole PDF the right way up.','rotate-pdf'],
  ['Crop PDF','Trim the margins of every page, or set a different crop for each.','crop-pdf'],
  ['Change PDF Page Size to A4','Make every page the same size: A4, Letter, Legal, A3 or A5.','pdf-page-size-a4'],
  ['Multiple Pages Per Sheet','Put 2, 4, 6 or more pages on one sheet, with a live preview.','multiple-pages-per-sheet'],
  ['Add Page Number to PDF','Add page numbers in the position and style you want.','add-page-number-to-pdf']]],
 ['Protect PDF',[
  ['Password Protect PDF','Lock a PDF with a password and limit printing or editing.','protect-pdf'],
  ['Unlock PDF','Take the password off a PDF you own, in your browser.','remove-pdf-password']]],
 ['Shipping Label Croppers',[
  ['Meesho Label Cropper','Crop Meesho shipping labels for thermal or A4 printing.','meesho-label-cropper'],
  ['Flipkart Label Cropper','Crop Flipkart shipping labels, with no file size limit.','flipkart-label-cropper'],
  ['Amazon Label Cropper','Crop Amazon shipping labels to 4x6 and skip the invoice pages.','amazon-label-cropper']]],
 ['More Compress & Resize Tools',[
  ['Reduce PDF Size','Reduce a PDF to 100KB, 200KB, 1MB or any size you type.','reduce-pdf-size'],
  ['Resize PDF in MB','Bring a big PDF under 1MB, 2MB, 5MB or 10MB.','reduce-pdf-in-mb'],
  ['Resize PDF','Change a PDF to the file size you want.','resize-pdf'],
  ...[20,25,30,40,50,100,150,200,250,300,400,500].map(n=>['Compress PDF To '+n+'kb','Reduce a PDF to '+n+'KB for forms and sharing.','compress-pdf-to-'+n+'kb']),
  ...[1,2,3,4,5,10].map(n=>['Compress PDF To '+n+'MB','Bring a large PDF under '+n+'MB.','compress-pdf-to-'+n+'mb'])]]
];
const quick=[['Compress PDF in KB','pdf-resize-in-kb'],['Merge PDF','merge-pdf'],['PDF to JPG','pdf-to-jpg'],['PDF to Word','pdf-to-word'],['Word to PDF','word-to-pdf'],['Image to PDF','image-to-pdf'],['Increase PDF Size','increase-pdf-size'],['Sign PDF','sign-pdf'],['Edit PDF','pdf-editor'],['Split PDF','split-pdf'],['Compress PDF to 200KB','compress-pdf-to-200kb'],['Compress PDF to 100KB','compress-pdf-to-100kb'],['Fill PDF Form','fill-pdf-form'],['Delete PDF Pages','remove-pdf-page'],['Crop PDF','crop-pdf']];
const localTools=new Set(['merge-pdf','split-pdf','rotate-pdf','remove-pdf-page','rearrange-pdf-pages','crop-pdf','add-page-number-to-pdf','watermark-pdf','image-to-pdf','pdf-to-jpg','count-words-in-pdf','pdf-to-text','text-to-pdf','pdf-page-size-a4']);
const href=slug=>localTools.has(slug)?'tool.html?tool='+encodeURIComponent(slug):slug.startsWith('https://')?slug:base+slug;
const quickGrid=document.getElementById('quick-grid'),sections=document.getElementById('sections');
quick.forEach(([name,slug])=>{const a=document.createElement('a');a.href=href(slug);a.textContent=name;a.dataset.search=name.toLowerCase();if(!localTools.has(slug)){a.title='Opens on Pi7';a.target='_blank';a.rel='noopener noreferrer'}quickGrid.append(a)});
groups.forEach(([title,tools],i)=>{const section=document.createElement('section');section.id=['compress','merge-split','to-pdf','from-pdf','edit-sign','pages','protect','labels','exact-size'][i];const h=document.createElement('h2');h.textContent=title;section.append(h);const grid=document.createElement('div');grid.className='card-grid';tools.forEach(([name,desc,slug])=>{const a=document.createElement('a');a.className='tool-card';a.href=href(slug);a.dataset.search=(name+' '+desc+' '+title).toLowerCase();const strong=document.createElement('strong'),p=document.createElement('p'),span=document.createElement('span');strong.textContent=name;p.textContent=desc;span.textContent=localTools.has(slug)?'Open Tool':'Open on Pi7 ↗';if(!localTools.has(slug)){a.target='_blank';a.rel='noopener noreferrer'}a.append(strong,p,span);grid.append(a)});section.append(grid);sections.append(section)});
const search=document.getElementById('tool-search'),sideSearch=document.getElementById('side-search'),status=document.getElementById('search-status');
function filter(value){const q=value.trim().toLowerCase();search.value=value;sideSearch.value=value;let total=0;document.querySelectorAll('.tool-card,.quick-grid a').forEach(a=>{const match=!q||a.dataset.search.includes(q);a.classList.toggle('hidden',!match);if(match&&a.classList.contains('tool-card'))total++});document.querySelectorAll('#sections section').forEach(s=>s.classList.toggle('hidden',!s.querySelector('.tool-card:not(.hidden)')));document.getElementById('most-used').classList.toggle('hidden',!quickGrid.querySelector('a:not(.hidden)'));status.hidden=!q;status.textContent=q?`${total} matching tools`:'';document.getElementById('empty').hidden=total>0||!q}
search.addEventListener('input',e=>filter(e.target.value));sideSearch.addEventListener('input',e=>filter(e.target.value));document.querySelector('.nav-search').addEventListener('click',()=>{search.focus();search.scrollIntoView({behavior:'smooth',block:'center'})});document.querySelectorAll('.menu>button').forEach(b=>b.addEventListener('click',()=>{const menu=b.parentElement;document.querySelectorAll('.menu').forEach(m=>{if(m!==menu){m.classList.remove('open');m.querySelector('button').setAttribute('aria-expanded','false')}});menu.classList.toggle('open');b.setAttribute('aria-expanded',String(menu.classList.contains('open')))}));document.addEventListener('click',e=>{if(!e.target.closest('.menu'))document.querySelectorAll('.menu').forEach(m=>{m.classList.remove('open');m.querySelector('button').setAttribute('aria-expanded','false')})});const mobile=document.getElementById('mobile-toggle'),nav=document.getElementById('main-nav');mobile.addEventListener('click',()=>{nav.classList.toggle('open');mobile.setAttribute('aria-expanded',String(nav.classList.contains('open')))});
document.querySelectorAll('a[href^="https://pdf.pi7.org/"],a[href^="https://image.pi7.org/"]').forEach(a=>{const slug=new URL(a.href).pathname.slice(1);if(localTools.has(slug))a.href=href(slug);else{a.title='Opens on Pi7';a.target='_blank';a.rel='noopener noreferrer'}});
