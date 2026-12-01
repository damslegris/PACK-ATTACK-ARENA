// SafariDriver may refuse file navigation before the document even exists.
// Check the same path via Launch Services (as Finder would), not by enabling
// file access in WebKit or relaxing Automation settings. Ephemeral CI screen.
import Cocoa
import Vision

let index = URL(fileURLWithPath: CommandLine.arguments[1])
let scratch = FileManager.default.temporaryDirectory.appendingPathComponent("pack-safari-screen.png")
let version = Bundle(path: "/Applications/Safari.app")?.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "unknown"
func run(_ exe: String, _ args: [String]) throws -> Int32 {
    let proc = Process(); proc.executableURL = URL(fileURLWithPath: exe); proc.arguments = args
    try proc.run(); proc.waitUntilExit(); return proc.terminationStatus
}
func lines() throws -> [(String, CGRect)] {
    guard try run("/usr/sbin/screencapture", ["-x", scratch.path]) == 0 else { return [] }
    let reader = VNRecognizeTextRequest(); reader.recognitionLevel = .accurate
    reader.recognitionLanguages = ["fr-FR", "en-US"]
    try VNImageRequestHandler(url: scratch).perform([reader]); return (reader.results ?? []).compactMap { row in
        row.topCandidates(1).first.map { ($0.string.uppercased(), row.boundingBox) }
    }
}
func click(_ rect: CGRect) {
    let frame = CGDisplayBounds(CGMainDisplayID()), p = CGPoint(x: frame.midX + (rect.midX-0.5)*frame.width, y: frame.minY+(1-rect.midY)*frame.height)
    for type in [CGEventType.leftMouseDown, .leftMouseUp] {
        CGEvent(mouseEventSource: nil, mouseType:type, mouseCursorPosition:p, mouseButton:.left)?.post(tap:.cghidEventTap)
    }
}
var title = false, garage = false, hud = false, readScreen = false
let openStatus = try run("/usr/bin/open", ["-a","Safari",index.path]); let stop = Date().addingTimeInterval(48)
while openStatus == 0 && Date() < stop && !hud {
    Thread.sleep(forTimeInterval: 2)
    let rows = (try? lines()) ?? []; readScreen = readScreen || !rows.isEmpty
    if !title, let (_,rect) = rows.first(where: { $0.0 == "JOUER" || $0.0.hasPrefix("JOUER ") }) {
        title = true; click(rect)
    } else if title && !garage, let (_,rect) = rows.first(where: { $0.0.contains("EN PISTE") }) {
        garage = true; click(rect)
    } else if garage { hud = rows.contains(where: { $0.0.contains("POSITION") }) }
}
try? FileManager.default.removeItem(at: scratch)
let report: [String:Any] = ["browser":"Safari", "version":version,"openStatus":openStatus,"screenReadable":readScreen,"titlePlay":title,"garage":garage,"raceHUD":hud]
let data = try JSONSerialization.data(withJSONObject:report)
print("::notice title=Finder launch::" + String(decoding:data,as:UTF8.self))
