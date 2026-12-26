"""八套议会衣装。原生头颈与双手由 vroid_body 负责，各自持物见 regalia。"""
import cloth_chapel
import cloth_east
import cloth_stage
import cloth_tide
from cloth_limbs import legwear, shoe, sleeve


def build(i, a):
    cuts = (
        cloth_chapel.bishop, cloth_chapel.saint, cloth_stage.biker, cloth_stage.painter,
        cloth_tide.build, cloth_east.duchess, cloth_stage.academy, cloth_east.archivist,
    )
    cuts[i](a)
    shoe(i, a)
    for side in (-1, 1):
        legwear(i, a, side)
        sleeve(i, a, side)
