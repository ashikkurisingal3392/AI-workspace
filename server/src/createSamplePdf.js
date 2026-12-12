import PDFDocument from "pdfkit";
import { createWriteStream } from "node:fs";
import { mkdir } from "node:fs/promises";
import { finished } from "node:stream/promises";


async function createPdf() {

    await mkdir("./uploads",{recursive:true})

    const outputPath ="./uploads/sample.pdf"

    const doc =new PDFDocument()

    const output =createWriteStream(outputPath)

    doc.pipe(output)
    
    doc.fontSize(20).text("JavaScript Learning Notes");

     doc.moveDown();
    
     doc.fontSize(12).text(`
JavaScript is a programming language used for web development.

A closure is a function that remembers variables from its outer lexical scope.

Promises are used to handle asynchronous operations in JavaScript.

Async and await make asynchronous code easier to read and understand.

Closures are useful for data privacy and maintaining state.
  `);

  doc.end();
  await finished(output)
 

  console.log("PDF created successfully!");
  console.log("File location:", outputPath);

}
createPdf().catch(console.error);