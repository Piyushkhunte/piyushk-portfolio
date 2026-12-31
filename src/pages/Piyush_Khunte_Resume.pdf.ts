import { readFile } from 'node:fs/promises';
import { PDFDocument, PDFString } from 'pdf-lib';
import { contact, links } from '../content';

// The submitted DOCX has plain text link labels. Add clickable annotations to
// the exported PDF without changing its printed appearance. Coordinates are
// points from the top left and correspond to src/assets/resume.pdf only.
export async function GET() {
  const original = await readFile('src/assets/resume.pdf');
  const pdf = await PDFDocument.load(original);
  const page = pdf.getPage(0);
  const height = page.getHeight();
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const portfolio =
    process.env.PORTFOLIO_URL ||
    (host ? 'https://' + host : 'https://piyush-khunte-portfolio.onrender.com/');

  function link(x: number, top: number, right: number, url: string) {
    const annotation = pdf.context.obj({
      Type: 'Annot',
      Subtype: 'Link',
      Rect: [x, height - top - 13, right, height - top],
      Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    });
    page.node.addAnnot(pdf.context.register(annotation));
  }

  link(160, 67, 234, 'tel:' + contact.phone.replaceAll(' ', ''));
  link(247, 67, 378, 'mailto:' + contact.email);
  link(391, 67, 435, contact.linkedin);
  link(447, 67, 482, contact.github);
  link(495, 67, 537, portfolio);
  link(539, 606, 560, links.bakery);
  link(526, 649, 560, links.krishi);
  link(512, 714, 560, links.sih);
  link(505, 728, 560, contact.leetcode);
  link(512, 765, 560, links.devops);
  link(512, 779, 560, links.aws);
  link(512, 793, 560, links.python);
  pdf.setTitle('Piyush Khunte | Full Stack Developer');
  pdf.setAuthor('Piyush Khunte');
  return new Response(new Uint8Array(await pdf.save()), {
    headers: { 'Content-Type': 'application/pdf' },
  });
}
