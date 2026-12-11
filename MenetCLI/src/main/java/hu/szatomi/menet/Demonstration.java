package hu.szatomi.menet;

import java.time.LocalDate;

public record Demonstration(
        int id,
        String name,
        LocalDate date,
        int count,
        String party,
        String leader,
        String attendant) {

    public static Demonstration fromLine(String line) {
        String[] fields = line.split(";", -1);
        return new Demonstration(
                Integer.parseInt(fields[0]),
                fields[1],
                LocalDate.parse(fields[2]),
                Integer.parseInt(fields[3]),
                fields[4],
                fields[5],
                fields[6]);
    }
}
