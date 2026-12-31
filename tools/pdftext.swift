// pdftext — extract plain text from a PDF using macOS's built-in PDFKit, with Vision OCR for scanned
// pages (no installs needed).
// Build once:  swiftc -O tools/pdftext.swift -o tools/bin/pdftext
// Use:         tools/bin/pdftext file.pdf                 all pages (OCR only for pages without a text layer)
//              tools/bin/pdftext file.pdf 3 5             pages 3..5 (1-based, inclusive)
//              tools/bin/pdftext --ocr file.pdf [a] [b]   force OCR on every page (for garbled text layers)
//              curl -sL URL | tools/bin/pdftext -          read the PDF from stdin
import AppKit
import Foundation
import PDFKit
import Vision

func fail(_ msg: String, _ code: Int32) -> Never {
    FileHandle.standardError.write((msg + "\n").data(using: .utf8)!)
    exit(code)
}

var args = Array(CommandLine.arguments.dropFirst())
var forceOCR = false
if let i = args.firstIndex(of: "--ocr") { forceOCR = true; args.remove(at: i) }
guard !args.isEmpty else { fail("usage: pdftext [--ocr] <file.pdf | -> [firstPage] [lastPage]", 2) }

let data: Data
if args[0] == "-" {
    data = FileHandle.standardInput.readDataToEndOfFile()
} else {
    guard let d = FileManager.default.contents(atPath: args[0]) else { fail("cannot read \(args[0])", 1) }
    data = d
}
guard let doc = PDFDocument(data: data) else {
    fail("not a readable PDF (is it an HTML error page? check with: file <path>)", 1)
}

func ocr(_ page: PDFPage) -> String {
    let box = page.bounds(for: .mediaBox)
    let scale: CGFloat = 2.5
    let img = page.thumbnail(of: CGSize(width: box.width * scale, height: box.height * scale), for: .mediaBox)
    guard let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { return "" }
    let req = VNRecognizeTextRequest()
    req.recognitionLevel = .accurate
    req.usesLanguageCorrection = true
    try? VNImageRequestHandler(cgImage: cg, options: [:]).perform([req])
    let obs = (req.results ?? []).sorted { a, b in
        abs(a.boundingBox.midY - b.boundingBox.midY) > 0.008
            ? a.boundingBox.midY > b.boundingBox.midY
            : a.boundingBox.minX < b.boundingBox.minX
    }
    return obs.compactMap { $0.topCandidates(1).first?.string }.joined(separator: "\n")
}

let first = max(1, args.count >= 2 ? Int(args[1]) ?? 1 : 1)
let last = min(doc.pageCount, args.count >= 3 ? Int(args[2]) ?? doc.pageCount : doc.pageCount)
if first > last { exit(0) }
for i in (first - 1)..<last {
    guard let page = doc.page(at: i) else { continue }
    let text = page.string ?? ""
    let useOCR = forceOCR || text.trimmingCharacters(in: .whitespacesAndNewlines).count < 20
    print("--- page \(i + 1) / \(doc.pageCount)\(useOCR ? " (OCR)" : "") ---")
    print(useOCR ? ocr(page) : text)
}
