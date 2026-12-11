package hu.szatomi.menet;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.text.Collator;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import javafx.application.Application;
import javafx.collections.FXCollections;
import javafx.geometry.Insets;
import javafx.scene.Scene;
import javafx.scene.control.Alert;
import javafx.scene.control.ListView;
import javafx.scene.control.Menu;
import javafx.scene.control.MenuBar;
import javafx.scene.control.MenuItem;
import javafx.scene.control.RadioButton;
import javafx.scene.control.ToggleGroup;
import javafx.scene.input.KeyCode;
import javafx.scene.input.KeyCodeCombination;
import javafx.scene.input.KeyCombination;
import javafx.scene.layout.HBox;
import javafx.scene.layout.Priority;
import javafx.scene.layout.VBox;
import javafx.stage.FileChooser;
import javafx.stage.Stage;

public class MenetGUI extends Application {

    private final List<Demonstration> rows = new ArrayList<>();
    private final ListView<String> leftList = new ListView<>();
    private final ListView<String> rightList = new ListView<>();
    private final RadioButton demonstrationsRadio = new RadioButton("Menetek");
    private final RadioButton attendantsRadio = new RadioButton("Felvonulók");
    private Stage stage;

    @Override
    public void start(Stage stage) {
        this.stage = stage;

        MenuItem openItem = new MenuItem("Megnyitás");
        openItem.setId("openItem");
        openItem.setAccelerator(new KeyCodeCombination(KeyCode.O, KeyCombination.CONTROL_DOWN));
        openItem.setOnAction(event -> chooseFile());
        MenuItem exitItem = new MenuItem("Kilépés");
        exitItem.setId("exitItem");
        exitItem.setOnAction(event -> stage.close());
        Menu fileMenu = new Menu("Fájl", null, openItem, exitItem);

        MenuItem aboutItem = new MenuItem("Névjegy");
        aboutItem.setId("aboutItem");
        aboutItem.setOnAction(event -> showAbout());
        Menu helpMenu = new Menu("Súgó", null, aboutItem);

        MenuBar menuBar = new MenuBar(fileMenu, helpMenu);

        ToggleGroup group = new ToggleGroup();
        demonstrationsRadio.setToggleGroup(group);
        demonstrationsRadio.setId("demonstrationsRadio");
        attendantsRadio.setToggleGroup(group);
        attendantsRadio.setId("attendantsRadio");
        demonstrationsRadio.setSelected(true);
        group.selectedToggleProperty().addListener((observable, oldValue, selected) -> fillLeftList());

        HBox radioBox = new HBox(10, demonstrationsRadio, attendantsRadio);
        radioBox.setPadding(new Insets(10, 10, 0, 10));

        leftList.setId("leftList");
        leftList.setPrefSize(200, 350);
        leftList.setMinWidth(200);
        leftList.setMaxWidth(200);
        rightList.setId("rightList");
        rightList.setPrefSize(400, 350);
        leftList.getSelectionModel().selectedItemProperty()
                .addListener((observable, oldValue, selected) -> fillRightList(selected));

        HBox listBox = new HBox(10, leftList, rightList);
        listBox.setPadding(new Insets(10));
        HBox.setHgrow(rightList, Priority.ALWAYS);

        VBox root = new VBox(menuBar, radioBox, listBox);
        VBox.setVgrow(listBox, Priority.ALWAYS);

        stage.setTitle("Menetek");
        stage.setScene(new Scene(root));
        stage.show();
    }

    void chooseFile() {
        FileChooser chooser = new FileChooser();
        chooser.setTitle("Megnyitás");
        chooser.getExtensionFilters().add(new FileChooser.ExtensionFilter("CSV fájlok", "*.csv"));
        File file = chooser.showOpenDialog(stage);
        if (file != null) {
            loadFile(file);
        }
    }

    void loadFile(File file) {
        try {
            List<String> lines = Files.readAllLines(file.toPath(), StandardCharsets.UTF_8);
            List<Demonstration> loaded = new ArrayList<>();
            for (String line : lines.subList(1, lines.size())) {
                if (!line.isBlank()) {
                    loaded.add(Demonstration.fromLine(line));
                }
            }
            rows.clear();
            rows.addAll(loaded);
            fillLeftList();
        } catch (IOException | RuntimeException e) {
            Alert alert = new Alert(Alert.AlertType.ERROR);
            alert.setTitle("Hiba");
            alert.setHeaderText(null);
            alert.setContentText("A fájl nem olvasható be: " + file.getName());
            alert.showAndWait();
        }
    }

    private void fillLeftList() {
        rightList.getItems().clear();
        List<String> names;
        if (demonstrationsRadio.isSelected()) {
            names = rows.stream().map(Demonstration::name).distinct().toList();
        } else {
            Collator collator = Collator.getInstance(Locale.forLanguageTag("hu"));
            names = rows.stream().map(Demonstration::attendant).distinct().sorted(collator).toList();
        }
        leftList.setItems(FXCollections.observableArrayList(names));
    }

    private void fillRightList(String selected) {
        if (selected == null) {
            rightList.getItems().clear();
            return;
        }
        List<String> names;
        if (demonstrationsRadio.isSelected()) {
            names = rows.stream()
                    .filter(row -> row.name().equals(selected))
                    .map(Demonstration::attendant)
                    .toList();
        } else {
            names = rows.stream()
                    .filter(row -> row.attendant().equals(selected))
                    .map(Demonstration::name)
                    .toList();
        }
        rightList.setItems(FXCollections.observableArrayList(names));
    }

    private void showAbout() {
        Alert alert = new Alert(Alert.AlertType.INFORMATION);
        alert.setTitle("Névjegy");
        alert.setHeaderText(null);
        alert.setContentText("Menetek - felvonulások és résztvevőik\nSzatomi, 13/A");
        alert.showAndWait();
    }

    public static void main(String[] args) {
        launch(args);
    }
}
