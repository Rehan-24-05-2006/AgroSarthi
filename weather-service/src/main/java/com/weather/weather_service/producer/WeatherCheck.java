package com.weather.weather_service.producer;

import com.weather.weather_service.service.WeatherService;
import lombok.RequiredArgsConstructor;
import org.example.notificationEvents.RainAlertEvent;
import org.example.userEvents.TemperatureAlertEvent;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class WeatherCheck {

    private final WeatherService weatherService;
    private final KafkaProducerService producerService;

    public void checkRain(TemperatureAlertEvent event) {

        Map<String, List<String>> cityEmails = event.getCityEmails();

        cityEmails.forEach((city, emails) -> {

            double rainProbability = weatherService.getRainProbability(city);
            System.out.println(city + " Rain Chance : " + rainProbability);

            if (rainProbability > 60) {

                RainAlertEvent notification = new RainAlertEvent();

                notification.setCity(city);
                notification.setEmails(emails);
                notification.setRainProbability(rainProbability);
                notification.setMessage("Rain chances are high in " + city);
                producerService.sendRainAlertEvent(notification);

                System.out.println("Send Alert To : " + emails);
            }

        });
    }

}