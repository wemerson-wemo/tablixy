package com.tablixy.backend.controller;

import com.tablixy.backend.model.MenuItem;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class MenuController {

    @GetMapping("/api/menu")
    public List<MenuItem> getMenu() {
        return List.of(
                new MenuItem("Pizza", 8.99),
                new MenuItem("Burger", 6.49),
                new MenuItem("cola", 2.50)
        );
    }
}
