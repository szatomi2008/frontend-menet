package hu.szatomi.menet;

import java.io.IOException;
import java.io.PrintStream;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.TreeMap;
import java.util.stream.Collectors;

public class MenetCLI {

    public static void main(String[] args) throws IOException {
        System.setOut(new PrintStream(System.out, true, StandardCharsets.UTF_8));

        List<Demonstration> rows = readRows("felvonulasok.csv");
        List<Demonstration> demonstrations = distinctDemonstrations(rows);

        System.out.println("1. feladat");
        System.out.println("Beolvasott sorok száma: " + rows.size());

        System.out.println();
        System.out.println("2. feladat");
        Demonstration biggest = rows.stream()
                .max(Comparator.comparingInt(Demonstration::count))
                .orElseThrow();
        System.out.println("Legnagyobb létszámú demonstráció:");
        System.out.println("  Azonosító: " + biggest.id());
        System.out.println("  Név: " + biggest.name());
        System.out.println("  Dátum: " + biggest.date());
        System.out.println("  Létszám: " + biggest.count());
        System.out.println("  Párt: " + biggest.party());
        System.out.println("  Vezető: " + biggest.leader());

        System.out.println();
        System.out.println("3. feladat");
        System.out.println("2026-ban kezdődő demonstrációk:");
        demonstrations.stream()
                .filter(d -> d.date().getYear() == 2026)
                .sorted(Comparator.comparingInt(Demonstration::count).reversed())
                .forEach(d -> System.out.println("  " + d.name() + " - " + d.count() + " fő"));

        System.out.println();
        System.out.println("4. feladat");
        List<String> attendants = rows.stream()
                .map(Demonstration::attendant)
                .distinct()
                .toList();
        System.out.println("Egyedi résztvevők száma: " + attendants.size());
        String chosen = attendants.get(new Random().nextInt(attendants.size()));
        System.out.println("Véletlenszerűen választott résztvevő: " + chosen);
        System.out.println("A választott résztvevő demonstrációi:");
        rows.stream()
                .filter(d -> d.attendant().equals(chosen))
                .forEach(d -> System.out.println("  - " + d.name() + " (" + d.date() + ")"));

        System.out.println();
        System.out.println("5. feladat");
        System.out.println("Demonstráció nevének szószáma:");
        for (Demonstration d : demonstrations) {
            System.out.println("  " + d.name() + " -> " + wordCount(d.name()) + " szó");
        }
        Demonstration longest = demonstrations.stream()
                .max(Comparator.comparingInt(d -> wordCount(d.name())))
                .orElseThrow();
        System.out.println("Leghosszabb demonstrációnév:");
        System.out.println("  " + longest.name() + " (" + wordCount(longest.name()) + " szó)");

        System.out.println();
        System.out.println("6. feladat");
        System.out.println("Demonstrációk száma éves bontásban:");
        Map<Integer, Long> perYear = demonstrations.stream()
                .collect(Collectors.groupingBy(d -> d.date().getYear(), TreeMap::new, Collectors.counting()));
        List<String> parts = new ArrayList<>();
        for (Map.Entry<Integer, Long> entry : perYear.entrySet()) {
            parts.add(entry.getKey() + ": " + entry.getValue());
        }
        System.out.println(String.join(", ", parts));

        System.out.println();
        System.out.println("7. feladat");
        List<Demonstration> small = demonstrations.stream()
                .filter(d -> d.count() <= 100)
                .toList();
        try (PrintWriter writer = new PrintWriter("rovidek.txt", StandardCharsets.UTF_8)) {
            for (Demonstration d : small) {
                writer.println(d.name() + " (" + d.count() + " fő)");
            }
        }
        System.out.println("A legfeljebb 100 fős demonstrációk adatai elmentve a rovidek.txt fájlba.");
        System.out.println("Mentett elemek száma: " + small.size());
        for (Demonstration d : small) {
            System.out.println("  - " + d.name() + " (" + d.count() + " fő)");
        }

        System.out.println();
        System.out.println("Program vége.");
    }

    static List<Demonstration> readRows(String fileName) throws IOException {
        List<String> lines = Files.readAllLines(Path.of(fileName), StandardCharsets.UTF_8);
        List<Demonstration> rows = new ArrayList<>();
        for (String line : lines.subList(1, lines.size())) {
            if (!line.isBlank()) {
                rows.add(Demonstration.fromLine(line));
            }
        }
        return rows;
    }

    static List<Demonstration> distinctDemonstrations(List<Demonstration> rows) {
        Map<Integer, Demonstration> byId = new TreeMap<>();
        for (Demonstration row : rows) {
            byId.putIfAbsent(row.id(), row);
        }
        return new ArrayList<>(byId.values());
    }

    static int wordCount(String name) {
        return name.trim().split("\\s+").length;
    }
}
