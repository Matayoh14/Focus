package io.github.matayoh14.focus.health;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/v1/health")
public class HealthController {

	@GetMapping
	public ResponseEntity<HealthData> applicationHealthCheck() {
		return ResponseEntity.ok(new HealthData("UP"));
	}
	
	public record HealthData(String status) {}
	
}
