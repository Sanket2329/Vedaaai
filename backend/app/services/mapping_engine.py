from typing import List, Tuple
import re
from app.schemas.assessment import ExtractedQuestion, AnswerRegion, MappedAnswer, QuestionMapping

class MappingEngine:
    """
    Maps detected answer regions to extracted questions based on labels, semantics, and context.
    """
    
    @staticmethod
    def _normalize_label(label: str) -> str:
        """Removes spaces, lowercase, punctuation for fuzzy matching."""
        if not label:
            return ""
        return re.sub(r'[^a-z0-9]', '', label.lower())

    def map_answers(
        self, questions: List[ExtractedQuestion], regions: List[AnswerRegion]
    ) -> Tuple[List[ExtractedQuestion], List[AnswerRegion]]:
        
        unmatched_regions = []
        
        # Simple heuristic mapping for now (label matching)
        for region in regions:
            matched = False
            region_label_norm = self._normalize_label(region.questionLabel)
            
            if region_label_norm:
                for q in questions:
                    q_num_norm = self._normalize_label(q.number)
                    q_disp_norm = self._normalize_label(q.displayNumber)
                    
                    if region_label_norm == q_num_norm or region_label_norm == q_disp_norm:
                        # Match found!
                        if not q.answer:
                            q.answer = MappedAnswer(
                                regionIds=[region.regionId],
                                pages=[region.page],
                                text=region.text
                            )
                        else:
                            # Continuation
                            q.answer.regionIds.append(region.regionId)
                            if region.page not in q.answer.pages:
                                q.answer.pages.append(region.page)
                                
                        q.status = "answered"
                        q.mapping = QuestionMapping(
                            confidence=region.confidence,
                            method="question_label"
                        )
                        matched = True
                        break
            
            if not matched:
                unmatched_regions.append(region)
                
        return questions, unmatched_regions
