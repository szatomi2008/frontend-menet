package hu.szatomi.menet;

public record Demonstration(int id, String name, String attendant) {

    public static Demonstration fromLine(String line) {
        String[] fields = line.split(";", -1);
        return new Demonstration(Integer.parseInt(fields[0]), fields[1], fields[6]);
    }
}
