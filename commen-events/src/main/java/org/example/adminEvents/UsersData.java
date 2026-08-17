package org.example.adminEvents;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UsersData {

    private Long userId;
    private String name;
    private String email;

}
