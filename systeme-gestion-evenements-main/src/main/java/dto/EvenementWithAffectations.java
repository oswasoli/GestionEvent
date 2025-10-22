package dto;

import com.example.event_back.models.Affectation;
import com.example.event_back.models.Evenement;
import lombok.Data;

import java.util.List;

@Data
public class EvenementWithAffectations {
    private Evenement evenement;
    private List<Affectation> affectations;

    public EvenementWithAffectations(Evenement evenement, List<Affectation> affectations) {
        this.evenement = evenement;
        this.affectations = affectations;
    }
}
