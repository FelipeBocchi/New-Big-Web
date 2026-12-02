package com.newbig.web.controller;

import com.newbig.web.config.infra.security.JwtService;
import com.newbig.web.config.infra.security.SecurityConfig;
import com.newbig.web.repository.EmployeeRepository;
import org.springframework.context.annotation.Import;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.bean.override.mockito.MockitoBean;

@Import(SecurityConfig.class)
@MockitoBean(types = {JwtService.class, EmployeeRepository.class})
@WithMockUser
abstract class AuthenticatedControllerTest {
}
