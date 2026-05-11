package com.example.demo;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

@CrossOrigin
@RestController
public class ScoreController {
	@GetMapping("/matches")
	public String getMatches() {
		RestTemplate restTemplate = new RestTemplate();
		String matchUrl = "https://api.cricapi.com/v1/currentMatches?apikey=2488c4ac-edb2-4369-bce9-055a18d84d08";
		String matchResponse = restTemplate.getForObject(matchUrl, String.class);
		return matchResponse;
	}
	
	@GetMapping("/score")
	public String getScore(@RequestParam String id) {
		RestTemplate restTemplate = new RestTemplate();
		String scoreUrl = "https://api.cricapi.com/v1/match_info?apikey=2488c4ac-edb2-4369-bce9-055a18d84d08&id=" + id;
		String scoreResponse = restTemplate.getForObject(scoreUrl, String.class);
		return scoreResponse;
	}
}
