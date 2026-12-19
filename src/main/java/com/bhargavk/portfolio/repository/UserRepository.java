package com.bhargavk.portfolio.repository;

import com.bhargavk.portfolio.entity.UserAuth;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<UserAuth, Long> {

    @Query("SELECT u.passcodeHash FROM UserAuth u WHERE u.id = 1")
    String getStoredPasscodeHash();
}
