import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
public class BcryptCheck {
  public static void main(String[] args) {
    BCryptPasswordEncoder e = new BCryptPasswordEncoder();
    System.out.println(e.encode("password123"));
  }
}
