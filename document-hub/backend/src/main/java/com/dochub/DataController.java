package com.dochub;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.Map;
import org.springframework.core.io.ClassPathResource;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Sends the guide text, document steps and official links to the frontend.
 * All content lives in src/main/resources/hub-data.json, so you can change
 * a link or a sentence without touching any Java code.
 */
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // lets the frontend (another port) call this API
public class DataController {

    private final JsonNode data;

    public DataController(ObjectMapper mapper) throws IOException {
        try (InputStream in = new ClassPathResource("hub-data.json").getInputStream()) {
            this.data = mapper.readTree(in);
        }
    }

    @GetMapping("/data")
    public JsonNode getData() {
        return data;
    }

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok");
    }
}
