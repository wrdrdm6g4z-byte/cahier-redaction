window.CAHIER = {
  // Ordre d'affichage des chapitres, avec les titres du professeur.
  chapitres: {
    algebre: ['Espaces vectoriels', 'Matrices', 'Applications linéaires', 'Réduction'],
    analyse: ['Fonctions', 'Intégration', 'Équations différentielles', 'Suites', 'Séries'],
    probabilites: ['Espaces probabilisés', 'Dénombrement', 'Variables aléatoires', 'Variables aléatoires à densité', 'Chaînes de Markov'],
    informatique: ['Simulation d’expériences aléatoires : le cas discret'],
  },

  modeles: [
    {
      id: 'methodes-sous-espace-vectoriel',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Méthodes : montrer qu'un ensemble est un sous-espace vectoriel",
      motsCles: ['méthodes', 'sous-espace vectoriel', 'SEV', 'caractérisation en trois points', 'Vect', 'noyau', 'ker', 'sous-espace propre', 'stable par combinaison linéaire'],
      source: 'Cours, chapitre 3 (et chapitre 4)',
      corps: String.raw`!! **1. Caractérisation en trois points** (chapitre 3, Prop. 14)

La méthode de base, qui marche toujours. On vérifie trois choses dans un espace vectoriel de référence $E$ :
a) $F\subset E$ (les éléments de $F$ sont bien des éléments de $E$) ;
b) $0_E\in F$ (le vecteur nul de $E$ vérifie la condition qui définit $F$) ;
c) $F$ est stable par combinaison linéaire : $\forall(\lambda,\mu)\in\R^2,\ \forall(x,y)\in F^2,\ \lambda.x+\mu.y\in F$.

> Soit $(\lambda,\mu)\in\R^2$. Soit $(x,y)\in F^2$.
> Alors, $\dots$ Donc, $\lambda.x+\mu.y\in F$.
> Donc, par caractérisation, $F$ est un sous-espace vectoriel de $E$.

!! **2. Écrire $F$ sous la forme d'un Vect** (chapitre 3, Prop. 15 et Prop. 34)

Si $F=\Vect(e_1,\dots,e_p)$, alors $F$ est un sous-espace vectoriel de $E$. En pratique, on part de la condition qui définit $F$, on exprime certaines coordonnées en fonction des autres (qui deviennent des paramètres), puis on regroupe selon chaque paramètre.
Avantage : on obtient en même temps une famille génératrice de $F$, utile ensuite pour une base ou la dimension.

> $X\in F\Longleftrightarrow\dots\Longleftrightarrow X=y.(3,1,0)+z.(0,0,1)$
> Donc, $F=\Vect((3,1,0),(0,0,1))$.
> Donc, $F$ est un sous-espace vectoriel de $\R^3$.

!! **3. Reconnaître un ensemble connu**

• Un sous-espace propre : pour tout $\lambda\in\R$, $\left\{X\in\mathcal{M}_{n,1}(\R)\ \middle|\ AX=\lambda X\right\}=\ker(A-\lambda I_n)$ est un sous-espace vectoriel de $\mathcal{M}_{n,1}(\R)$ (chapitre 4, Prop. 26).
• L'ensemble des solutions d'un système linéaire homogène : $\ker(A)=\left\{X\in\mathcal{M}_{p,1}(\R)\ \middle|\ AX=0\right\}$ est un sous-espace vectoriel de $\mathcal{M}_{p,1}(\R)$. C'est un exercice du cours (chapitre 3, Exercice 2), pas une proposition : le redémontrer par la méthode 1.

!! **Pour aller vite**

• Pour montrer qu'un ensemble peut être muni d'une structure d'espace vectoriel, il suffit de montrer que c'est un sous-espace vectoriel d'un espace vectoriel de référence (chapitre 3, Remarques 20).
• Si $0_E\notin F$, $F$ n'est pas un sous-espace vectoriel : c'est le premier test à faire (chapitre 3, Remarques 21).`,
    },
    {
      id: 'methodes-famille-libre',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Méthodes : montrer qu'une famille est libre",
      motsCles: ['méthodes', 'famille libre', 'liberté', 'colinéaires', 'degrés échelonnés', 'vecteurs propres', 'rang', 'sous-famille'],
      source: 'Cours, chapitres 3 et 4',
      corps: String.raw`!! **1. Par la définition** (chapitre 3, Déf. 17)

La méthode universelle. On part d'une combinaison linéaire nulle, on la traduit en système (coordonnée par coordonnée, ou coefficient par coefficient pour des polynômes et des matrices) et on montre que tous les coefficients sont nuls.

> Soit $(\lambda_1,\dots,\lambda_p)\in\R^p$ tel que $\lambda_1.e_1+\dots+\lambda_p.e_p=0_E$.
> Alors, $\dots$ Donc, $\lambda_1=\dots=\lambda_p=0$.
> Ainsi, $\forall(\lambda_1,\dots,\lambda_p)\in\R^p,\ \sum\limits_{k=1}^p\lambda_k.e_k=0_E\Rightarrow\forall k\in\ent{1}{p},\ \lambda_k=0$.
> Donc, $(e_1,\dots,e_p)$ est libre dans $E$.

!! **2. Un seul vecteur, non nul** (chapitre 3, Prop. 19)

> $(x)$ est libre dans $E$ en tant que famille réduite à un vecteur non nul de $E$ : $x\neq0_E$.

!! **3. Deux vecteurs non colinéaires** (chapitre 3, Prop. 20, HP)

Une famille de deux vecteurs est libre si et seulement si aucun des deux n'est un multiple de l'autre. Ne vaut que pour deux vecteurs.

!! **4. Polynômes de degrés échelonnés** (chapitre 3, Prop. 23, HP)

Si les degrés sont tous différents et rangés dans l'ordre croissant, $0\leqslant\deg(Q_1)<\deg(Q_2)<\dots<\deg(Q_n)$, alors $(Q_1,\dots,Q_n)$ est libre. Par exemple : $\left(1,X+2,X^3+X\right)$.

!! **5. Sous-famille d'une famille libre** (chapitre 3, Prop. 21 (i))

Si l'on retire des vecteurs à une famille libre connue (une base par exemple), la famille obtenue reste libre.

!! **6. Vecteurs propres associés à des valeurs propres distinctes** (chapitre 4, Prop. 30)

On concatène des familles libres prises dans des sous-espaces propres associés à des valeurs propres deux à deux distinctes : la famille obtenue est libre, sans calcul.

> Les familles $(u_1)$ et $(u_2)$ sont respectivement libres dans $E_0(A)$ et $E_1(A)$ en tant que familles réduites à un vecteur non nul de ces deux sous-espaces vectoriels.
> Donc, par théorème (concaténation de familles libres issues de sous-espaces propres distincts), $(u_1,u_2)$ est libre dans $\mathcal{M}_{3,1}(\R)$.

!! **7. Par le rang ou une matrice inversible** (chapitre 3, Prop. 51)

Si la famille compte exactement $n=\dim(E)$ vecteurs, elle est une base, donc libre, si et seulement si $\rg(u_1,\dots,u_n)=n$, si et seulement si la matrice $\mathrm{Mat}_\mathcal{B}(u_1,\dots,u_n)$ est inversible.
Plus généralement (non explicite dans le cours) : $(u_1,\dots,u_p)$ est libre si et seulement si $\rg(u_1,\dots,u_p)=p$.`,
    },
    {
      id: 'methodes-famille-liee',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Méthodes : montrer qu'une famille est liée",
      motsCles: ['méthodes', 'famille liée', 'relation de liaison', 'colinéaires', 'combinaison linéaire', 'vecteur nul', 'cardinal', 'dimension', 'sur-famille'],
      source: 'Cours, chapitre 3',
      corps: String.raw`!! **1. Exhiber une relation de liaison** (chapitre 3, Déf. 17)

Trouver des réels $\lambda_1,\dots,\lambda_p$ non tous nuls tels que $\lambda_1.e_1+\dots+\lambda_p.e_p=0_E$ : souvent « à l'œil », sinon en résolvant le système de la définition de la liberté et en trouvant une solution non nulle.

> $1.(1,2)+1.(3,4)+(-1).(4,6)=(0,0)$, et $1\neq0$.
> Donc, la famille $((1,2),(3,4),(4,6))$ est liée dans $\R^2$.

!! **2. Un vecteur est combinaison linéaire des autres** (chapitre 3, Prop. 17)

> $2X+5=2.(X+2)+1.1$
> Donc, $2X+5$ s'écrit comme combinaison linéaire des autres vecteurs de la famille $(1,X+2,2X+5)$.
> Donc, cette famille est liée dans $\R_2[X]$.

!! **3. Le vecteur nul, ou deux fois le même vecteur** (chapitre 3, Prop. 18)

Toute famille qui contient $0_E$, ou qui contient deux fois le même vecteur, est liée.

!! **4. Deux vecteurs colinéaires** (chapitre 3, Prop. 20 et Remarques 28, HP)

Deux vecteurs dont l'un est un multiple de l'autre forment une famille liée. Plus généralement, toute famille qui contient deux vecteurs colinéaires est liée.

!! **5. Trop de vecteurs** (chapitre 3, Prop. 41 (ii))

Toute famille qui compte strictement plus de $\dim(E)$ vecteurs est liée.

> La famille comporte 3 vecteurs de $\R^2$ et $3>2=\dim(\R^2)$.
> Donc, par théorème, elle est liée dans $\R^2$.

!! **6. Sur-famille d'une famille liée** (chapitre 3, Prop. 21 (ii))

Si l'on ajoute des vecteurs à une famille liée, elle reste liée.

!! **7. Par le rang** (non explicite dans le cours)

Si $\rg(u_1,\dots,u_p)<p$, la famille est liée. En particulier, les colonnes d'une matrice carrée non inversible forment une famille liée (chapitre 3, Prop. 48).`,
    },
    {
      id: 'methodes-famille-generatrice',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Méthodes : montrer qu'une famille est génératrice",
      motsCles: ['méthodes', 'famille génératrice', 'Vect', 'base', 'dimension', 'cardinal', 'rang'],
      source: 'Cours, chapitre 3',
      corps: String.raw`Une famille est toujours génératrice **d'un** espace précis : « génératrice » seul n'a pas de sens (chapitre 3, Remarques 23).

!! **1. Par la définition** (chapitre 3, Déf. 16)

On prend un vecteur quelconque de $E$ et on montre qu'il s'écrit comme combinaison linéaire des vecteurs de la famille. Il suffit de trouver une écriture : l'unicité n'est pas demandée.

> Soit $X\in\R^2$. Alors, on dispose de $(x,y)\in\R^2$ tel que $X=(x,y)$.
> Or, $(x,y)=(x,0)+(0,y)=x.(1,0)+y.(0,1)$.
> Ainsi, $\forall X\in\R^2,\ \exists(x,y)\in\R^2,\ X=x.(1,0)+y.(0,1)$.
> Donc, $((1,0),(0,1))$ est une famille génératrice de $\R^2$.

!! **2. Écrire l'espace sous la forme d'un Vect** (chapitre 3, Déf. 16)

Dire que $(e_1,\dots,e_p)$ est génératrice de $F$, c'est dire que $F=\Vect(e_1,\dots,e_p)$. On paramètre $F$ comme pour montrer que c'est un sous-espace vectoriel, puis on conclut.

> Donc, $F=\Vect(e_1,\dots,e_p)$.
> Donc, $(e_1,\dots,e_p)$ est une famille génératrice de $F$.

!! **3. Libre avec le bon nombre de vecteurs** (chapitre 3, Prop. 41 (v))

Une famille libre qui compte exactement $\dim(E)$ vecteurs est une base de $E$, donc génératrice de $E$. Souvent plus simple : la liberté se montre avec un système dont le second membre est nul. Il faut connaître $\dim(E)$.

!! **4. Transformer une famille génératrice connue** (chapitre 3, Prop. 16)

On garde une famille génératrice de $E$ si l'on :
• change l'ordre des vecteurs ;
• retire le vecteur nul ;
• ajoute à un vecteur une combinaison linéaire des autres ;
• multiplie un vecteur par un réel non nul ;
• retire un vecteur qui apparaît deux fois, ou qui est combinaison linéaire des autres ;
• ajoute n'importe quel vecteur de $E$ (toute sur-famille d'une famille génératrice est génératrice).

!! **5. Par une matrice inversible** (chapitre 3, Prop. 51)

Si la famille compte exactement $n=\dim(E)$ vecteurs et que $\mathrm{Mat}_\mathcal{B}(u_1,\dots,u_n)$ est inversible (ou que son rang vaut $n$), c'est une base de $E$, donc une famille génératrice de $E$.

!! **Attention**

Une famille qui compte strictement moins de $\dim(E)$ vecteurs n'est jamais génératrice de $E$ (chapitre 3, Prop. 41 (iv)).`,
    },
    // Cahier, p. 1
    {
      id: 'absurde-combinaison-lineaire',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Raisonnement par l'absurde ⊕ Un vecteur donné n'est pas combinaison linéaire d'autres",
      motsCles: ['absurde', 'combinaison linéaire', 'contradiction', 'identification'],
      corps: String.raw`!! $\odot$ Montrons que : $M=\begin{pmatrix}-2&3\\3&-2\end{pmatrix}$ n'est pas combinaison linéaire de $N_1=\begin{pmatrix}3&0\\0&0\end{pmatrix}$, $N_2=\begin{pmatrix}0&1\\2&0\end{pmatrix}$, $N_3=\begin{pmatrix}0&0\\1&1\end{pmatrix}$

__Raisonnons par l'absurde__ et ==supposons que== $M$ s'écrit comme combinaison linéaire de $N_1, N_2, N_3$.
Alors, ==on dispose de== $(\lambda_1,\lambda_2,\lambda_3)\in\R^3$ tel que :
$$M=\lambda_1N_1+\lambda_2N_2+\lambda_3N_3.$$
Donc,
$$M=\begin{pmatrix}3\lambda_1&\lambda_2\\2\lambda_2+\lambda_3&\lambda_3\end{pmatrix}$$
Donc, par ==identification des coefficients 2 à 2 :==
$$\begin{cases}3\lambda_1=-2\\\lambda_2=3\\2\lambda_2+\lambda_3=3\\\lambda_3=-2\end{cases}$$
Donc,
$$\begin{cases}\lambda_1=-2/3\\\lambda_2=3\\\lambda_3=-2\\4=3\end{cases}$$
Donc, $4=3$
Or, $4\neq3$
==Nous avons donc obtenu une contradiction.==
Donc, [[$M$ ne s'écrit pas comme ...]]`,
    },

    // Cahier, p. 2
    {
      id: 'sev-caracterisation-3-points',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Montrer qu'un ensemble est un SEV d'un EV de référence → caractérisation en 3 points",
      motsCles: ['sous-espace vectoriel', 'stable par combinaison linéaire', 'caractérisation'],
      corps: String.raw`!! $\odot$ Montrons que $F_2=\{(x,y,z)\in\R^3\mid x+y+z=0\}$ est un SEV de $(\R^3,+,\cdot)$

On a :

> $\odot$ Par définition de $F_2$, ==$F_2\subset\R^3$==.

> $\odot$ On a :
$$0_{\R^3}=(0,0,0)$$
Donc, $0_{\R^3}\in\R^3$ et $0+0+0=0$
Donc, ==$0_{\R^3}\in F_2$==.

> $\odot$ Montrons que $F_2$ __est stable par combinaison linéaire__
Soit $(\lambda,\mu)\in\R^2$
Soit $(X,Y)\in(F_2)^2$
Montrons que : $\lambda X+\mu Y\in F_2$.
Comme $\begin{cases}X\in F_2\\Y\in F_2\end{cases}$, on dispose de 6 nombres réels $x_1,x_2,x_3,y_1,y_2,y_3$ tels que :
$$X=(x_1,x_2,x_3)\ \text{ et }\ Y=(y_1,y_2,y_3)$$
et
$$\begin{cases}x_1+x_2+x_3=0\\y_1+y_2+y_3=0\end{cases}\quad(*)$$
Alors, $\lambda X+\mu Y=(\lambda x_1+\mu y_1,\lambda x_2+\mu y_2,\lambda x_3+\mu y_3)$
Donc, $\lambda X+\mu Y\in\R^3$ et $(\lambda x_1+\mu y_1)+(\lambda x_2+\mu y_2)+(\lambda x_3+\mu y_3)=0$ d'après $(*)$
Donc, $\lambda X+\mu Y\in F_2$, et ce pour tout $(\lambda,\mu)\in\R^2$ et pour tout $(X,Y)\in(F_2)^2$.
Donc, ==$F_2$ est stable par combinaison linéaire==

Donc, d'après les 3 points $\odot$ précédents, par théorème, ...`,
    },

    // Cahier, p. 3
    {
      id: 'sev-vect',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Montrer qu'un ensemble est un SEV à l'aide de « Vect »",
      motsCles: ['sous-espace vectoriel', 'famille génératrice', 'engendré'],
      source: 'Modèle 3 : DS n° 2, question 7) (a)',
      corps: String.raw`!! $\odot$ __Modèle 1 :__ très prenant en notations

!! Montrons que $G_1=\{(x,y,z)\in\R^3\mid 3y-x=0\}$ est un SEV de $(\R^3,+,\cdot)$

Soit $X\in\R^3$.
Alors,
$$\begin{aligned}X\in G_1&\Longleftrightarrow\exists(x,y,z)\in\R^3,\ X=(x,y,z)\ \text{ et }\ 3y-x=0\\&\Longleftrightarrow\exists(x,y,z)\in\R^3,\ X=(x,y,z)\ \text{ et }\ x=3y\\&\Longleftrightarrow\exists(y,z)\in\R^2,\ X=(3y,y,z)\\&\Longleftrightarrow\exists(z,y)\in\R^2,\ X=y(3,1,0)+z(0,0,1)\\&\Longleftrightarrow X\in\Vect((3,1,0),(0,0,1))\end{aligned}$$
Donc, en vertu des équivalences précédentes,
$G_1=\Vect((3,1,0),(0,0,1))$
Or, $(3,1,0)\in\R^3$ et $(0,0,1)\in\R^3$.
Donc, $G_1$ est le SEV de $\R^3$ engendré par la famille $((3,1,0),(0,0,1))$
Donc, [[$G_1$ est un SEV de $(\R^3,+,\cdot)$]]

!! $\odot$ __Modèle 2 :__ Modèle 1 « perverti »

Soit $X=(x,y,z)\in\R^3$.
Alors,
$$\begin{aligned}X\in G_1&\Longleftrightarrow3y-x=0\\&\Longleftrightarrow x=3y\\&\Longleftrightarrow X=(3y,y,z)\\&\Longleftrightarrow X=y(3,1,0)+z(0,0,1)\end{aligned}$$
Donc,
$$G_1=\Vect((3,1,0),(0,0,1))$$

!! $\odot$ __Modèle 3 :__ Le plus rapide

Nous avons successivement :
$$\begin{aligned}E&=\left\{\begin{pmatrix}a&b&c\\a&b&c\\a&b&c\end{pmatrix},\ (a,b,c)\in\R^3\right\}\quad(1)\\&=\left\{\begin{pmatrix}a&0&0\\a&0&0\\a&0&0\end{pmatrix}+\begin{pmatrix}0&b&0\\0&b&0\\0&b&0\end{pmatrix}+\begin{pmatrix}0&0&c\\0&0&c\\0&0&c\end{pmatrix},\ (a,b,c)\in\R^3\right\}\\&=\left\{a\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}+b\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix}+c\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix},\ (a,b,c)\in\R^3\right\}\\&=\operatorname{vect}\left(\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix},\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix},\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\right)\end{aligned}$$
$(1)$ : par définition de $E$
Or,
$$\left(\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix},\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix},\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\right)\in(M_3(\R))^3.$$
Ainsi, $E$ est le sous-espace vectoriel de $M_3(\R)$ engendré par la famille $\left(\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix},\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix},\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\right)$.
Donc, en particulier, [[$E$ est un sous-espace vectoriel de $M_3(\R)$.]]`,
    },

    // Cahier, p. 4
    {
      id: 'famille-libre',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Montrer qu'une famille est libre",
      motsCles: ['liberté', 'identification', 'coefficients'],
      source: 'DS n° 2, question 3) (b)',
      corps: String.raw`Soit $(a,b)\in\R^2$.
On suppose que $aI_3+bM=0_{F_n}$.
Donc :
$$a\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}+b\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}=0_{M_3(\R)}$$
Donc :
$$\begin{pmatrix}a&0&0\\0&a&0\\0&0&a\end{pmatrix}+\begin{pmatrix}0&0&b\\0&0&b\\0&0&b\end{pmatrix}=0_{M_3(\R)}$$
Donc :
$$\begin{pmatrix}a&0&b\\0&a&b\\0&0&a+b\end{pmatrix}=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$
Donc, en particulier, $a=0$ et $b=0$.
Ainsi :
$$\forall(a,b)\in\R^2,\ aI_3+bM=0_{F_n}\Rightarrow(a,b)=(0,0)$$
Ainsi, $(I_3,M)$ est libre dans $F_n$.`,
    },

    // Cahier, p. 6
    {
      id: 'coordonnees-dans-une-base',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Amener les coordonnées d'un vecteur dans une base",
      motsCles: ['coordonnées', 'base', 'système'],
      corps: String.raw`!! $\odot$ Déterminons les coordonnées de $(1,2,3)$ dans $B=((1,0,1),(-3,0,0),(0,-1,2))$

On a :

> $\odot$ $B$ est une base de $\R^3$
$\odot$ $(1,2,3)\in\R^3$

Alors,
$$(1,2,3)=a\cdot(1,0,1)+b\cdot(-3,0,0)+c\cdot(0,-1,2)\Longleftrightarrow\begin{cases}a=7\\b=2\\c=-2\end{cases}$$
Ainsi, ==si== $\begin{cases}a=7\\b=2\\c=-2\end{cases}$, ==alors== $(1,2,3)=a(1,0,1)+b(-3,0,0)+c(0,-1,2)$

Donc,
$$(1,2,3)=\underline{7}(1,0,1)+\underline{2}(-3,0,0)+\underline{(-2)}(0,-1,2)$$
Donc, [[$(7,2,-2)$ sont les coordonnées de $(1,2,3)$ dans $B$.]]`,
    },

    // Cahier, p. 7 (non numérotée sur la photo)
    {
      id: 'dimension-sous-espace',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Expliciter la dimension d'un sous-espace vectoriel",
      motsCles: ['dimension', 'base', 'cardinal'],
      corps: String.raw`On a :
$$\left(\begin{pmatrix}2\\1\end{pmatrix}\right)\text{ est une base de }F_1.$$
Or, la famille $\left(\begin{pmatrix}2\\1\end{pmatrix}\right)$ comporte très exactement un vecteur.
Donc, [[$\dim(F_1)=1$]]`,
    },

    // Cahier, p. 8
    {
      id: 'base-polynomes-racines-communes',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: "Montrer qu'une famille de polynômes est une base en exploitant les racines communes",
      motsCles: ['polynômes', 'base', 'liberté', 'cardinal', 'dimension'],
      corps: String.raw`!! $\odot$ Montrons que $\mathcal{F}=(X^2,X^2-X,(X-1)^2)$ est une base de $\R_2[X]$.

• Montrons que $\mathcal{F}$ est libre dans $\R_2[X]$.
Soit $(a,b,c)\in\R^3$.
On suppose :
$$aX^2+b(X^2-X)+c(X-1)^2=0_{\R_2[X]}\quad(*)$$
Donc :
$$\forall x\in\R,\ ax^2+b(x^2-x)+c(x-1)^2=0_\R.$$
Donc, en particulier, « pour $x=0$ » et « pour $x=1$ » :
$$\begin{cases}a0^2+b(0^2-0)+c(0-1)^2=0_\R\\a1^2+b(1^2-1)+c(1-1)^2=0_\R\end{cases}$$
Donc : $\begin{cases}c=0\\a=0\end{cases}\quad(A)$

Donc, d'après $(*)$,
$$0X^2+b(X^2-X)+0(X-1)^2=0_{\R_2[X]}$$
Donc, $b(X^2-X)=0_{\R_2[X]}$
Or, $X^2-X\neq0_{\R_2[X]}$
Donc, par théorème, $b=0$. $(B)$
Donc, d'après $(A)$ et $(B)$, $\begin{cases}a=0\\b=0\\c=0\end{cases}$

Donc :
$$aX^2+b(X^2-X)+c(X-1)^2=0_{\R_2[X]}\Longrightarrow\begin{cases}a=0\\b=0\\c=0\end{cases},$$
et ce pour tout $(a,b,c)\in\R^3$.

Donc, $\mathcal{F}$ est libre dans $\R_2[X]$
Or, $\odot$ $\mathcal{F}$ comporte très exactement 3 vecteurs
$\odot$ Par théorème, $\dim(\R_2[X])=2+1=3$

Donc, par théorème, [[$\mathcal{F}$ est une base de $\R_2[X]$]]`,
    },

    {
      id: 'methodes-matrice-inversible',
      ajoute: '2026-11-19',
      modifie: '2026-11-28',
      domaine: 'algebre',
      chapitre: 'Matrices',
      titre: "Méthodes : montrer qu'une matrice est inversible",
      motsCles: ['méthodes', 'inversible', 'inverse', 'pivot de Gauss', 'système de Cramer', 'triangulaire', 'déterminant', 'rang', 'valeur propre', 'polynôme annulateur', 'noyau', 'endomorphisme', 'bijective', 'automorphisme', 'Mat'],
      source: 'Cours, chapitres 3, 4 et 7',
      corps: String.raw`!! **1. Trouver une matrice $B$ telle que $AB=I_n$** (chapitre 4, Prop. 13)

Un seul des deux produits suffit : si $AB=I_n$ (ou $BA=I_n$), alors $A$ est inversible d'inverse $B$, sans calculer l'autre produit.

> $AB=I_n$. Donc, par théorème, $A$ est inversible et $A^{-1}=B$.

!! **2. Le système $AX=0$** (chapitre 4, Prop. 15 (v) ⇔ (i) ; chapitre 7, Remarques 18)

La méthode de référence quand on ne demande pas l'inverse. On échelonne le système $AX=0_{\mathcal{M}_{n,1}(\R)}$ avec le pivot de Gauss, puis on regarde s'il est de Cramer (une seule solution, $X=0$) : si oui, $A$ est inversible. Cela revient à montrer que $\ker(A)=\left\{0_{\mathcal{M}_{n,1}(\R)}\right\}$ :
$$A\text{ est inversible}\Leftrightarrow\ker(A)=\left\{0_{\mathcal{M}_{n,1}(\R)}\right\}$$

!! **3. Le système $AX=Y$** (chapitre 4, Prop. 15 (iv) et Prop. 16)

Quand on demande aussi l'inverse. Pour tout $Y$, on résout $AX=Y$ : si l'on trouve une unique solution de la forme $X=BY$, alors $A$ est inversible et $A^{-1}=B$.

!! **4. Matrice triangulaire ou diagonale** (chapitre 4, Prop. 18 et Prop. 19)

Une matrice triangulaire est inversible si et seulement si tous ses coefficients diagonaux sont non nuls. Pour une matrice diagonale inversible, l'inverse s'obtient en inversant chaque coefficient diagonal : $1/a_1,\dots,1/a_n$.

!! **5. Matrice d'ordre 2 : le déterminant** (chapitre 4, Prop. 20)

$A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ est inversible si et seulement si $\det(A)=ad-bc\neq0$.
La formule $A^{-1}=\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ est HP : seulement pour vérifier ses calculs.

!! **6. Le rang, ou les colonnes** (chapitre 4, Prop. 17 ; chapitre 3, Prop. 48)

$A\in\mathcal{M}_n(\R)$ est inversible si et seulement si $\rg(A)=n$, si et seulement si ses $n$ colonnes (ou ses $n$ lignes) forment une base. À l'inverse, une relation visible entre les colonnes (ou les lignes) montre tout de suite que $A$ n'est pas inversible.
Si $A=\operatorname{Mat}_\mathcal{B}(f)$, alors $\rg(A)=\rg(f)$ (chapitre 7, Prop. 39) : $A$ est inversible si et seulement si $\rg(f)=n$.

!! **7. $0$ n'est pas valeur propre** (chapitre 4, Prop. 25)

Utile quand le spectre est déjà connu.

> $0\notin\Sp(A)$. Donc, par théorème, $A$ est inversible.

!! **8. Un polynôme annulateur de coefficient constant non nul** (chapitre 4, Prop. 21, HP : à redémontrer à chaque fois)

On isole $I_n$ dans la relation, puis on factorise par $A$ pour faire apparaître $AB=I_n$, et on conclut par la méthode 1.

> $M^2-3M+2I_3=0_{\mathcal{M}_3(\R)}$
> Donc, $M(M-3I_3)=-2I_3$.
> Donc, $M\left(-\dfrac{1}{2}(M-3I_3)\right)=I_3$.
> Donc, par théorème, $M$ est inversible et $M^{-1}=\dfrac{1}{2}(3I_3-M)$.

!! **9. Construite à partir de matrices inversibles** (chapitre 4, Prop. 14 ; chapitre 3, Prop. 53 ; chapitre 7, Prop. 41)

Si $A$ et $B$ sont inversibles, alors $AB$, $A^k$, $^t\!A$ et $A^{-1}$ le sont aussi. Une matrice de passage d'une base à une autre est toujours inversible : $(P_{\mathcal{B},\mathcal{B}'})^{-1}=P_{\mathcal{B}',\mathcal{B}}$.

!! **10. L'endomorphisme associé est bijectif** (chapitre 7, Prop. 38 et Prop. 28)

Si $f$ est un endomorphisme de $E$ et $\mathcal{B}$ une base de $E$ :
$$\begin{aligned}&f\text{ est bijective}\\\Leftrightarrow\ &\operatorname{Mat}_\mathcal{B}(f)\text{ est inversible}\end{aligned}$$
De plus, si $f$ est bijective, $\operatorname{Mat}_\mathcal{B}(f^{-1})=\operatorname{Mat}_\mathcal{B}(f)^{-1}$.
Pour $f$ endomorphisme en dimension finie, $f$ bijective $\Leftrightarrow$ $f$ injective $\Leftrightarrow$ $f$ surjective : il suffit de montrer que $\ker(f)=\{0_E\}$.

> $\operatorname{Mat}_\mathcal{B}(f)=A$ et $f$ est bijective. Donc, par théorème, $A$ est inversible.`,
    },
    // Cahier, p. 9
    {
      id: 'rang-inversibilite-det',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Matrices',
      titre: "Calcul du rang d'une matrice par son inversibilité ⊕ det",
      motsCles: ['rang', 'inversible', 'déterminant'],
      corps: String.raw`On a :
$$A_3=\begin{pmatrix}1&2\\5&3\end{pmatrix}$$
Donc, $A_3\in M_2(\R)$ et
$$\begin{aligned}\det(A_3)&=\det\begin{pmatrix}1&2\\5&3\end{pmatrix}\\&=1\times3-2\times5\\&=-7\end{aligned}$$
Or, $-7\neq0$
Donc, $\det(A_3)\neq0$
Donc, par théorème, $A_3$ est inversible
Or, $A_3\in M_2(\R)$.
Donc, par théorème, [[$\rg(A_3)=2$]]`,
    },

    {
      id: 'methodes-spectre',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Méthodes : déterminer le spectre d'une matrice",
      motsCles: ['méthodes', 'spectre', 'valeurs propres', 'Sp(A)', 'système à paramètre', 'rang', 'déterminant', 'triangulaire', 'polynôme annulateur', 'semblables'],
      source: 'Cours, chapitre 4',
      corps: String.raw`Pour une matrice $A\in\mathcal{M}_n(\R)$. Le spectre peut être vide.

!! **1. Le système $(A-\lambda I_n)X=0$** (chapitre 4, Prop. 22 (i) ⇔ (ii))

$\lambda$ est valeur propre de $A$ si et seulement si ce système admet une solution $X$ non nulle. On échelonne le système en gardant $\lambda$ comme paramètre, puis on cherche les valeurs de $\lambda$ pour lesquelles il n'a plus une seule solution.
À choisir quand on demande aussi les sous-espaces propres : les calculs resservent.

!! **2. Le rang de $A-\lambda I_n$** (chapitre 4, Prop. 22 (i) ⇔ (vi))

$\lambda\in\Sp(A)\Longleftrightarrow\rg(A-\lambda I_n)<n$. On échelonne $A-\lambda I_n$ et on cherche les $\lambda$ qui annulent un pivot.
À choisir quand seul le spectre est demandé.

!! **3. Matrice d'ordre 2 : le déterminant** (chapitre 4, Prop. 22 (i) ⇔ (v) et Prop. 20)

$\lambda\in\Sp(A)\Longleftrightarrow A-\lambda I_2$ n'est pas inversible $\Longleftrightarrow\det(A-\lambda I_2)=0$. On résout cette équation du second degré en $\lambda$.

!! **4. Matrice triangulaire ou diagonale** (chapitre 4, Prop. 23 et Prop. 24)

Le spectre est l'ensemble des coefficients diagonaux. Chaque valeur ne s'écrit qu'une fois.

> $D$ est une matrice diagonale dont les coefficients diagonaux sont $1$, $0$, $1$ et $3$.
> Donc, par théorème, $\Sp(D)=\{1;0;1;3\}$.
> Ainsi, $\Sp(D)=\{0;1;3\}$.

!! **5. Un polynôme annulateur** (chapitre 4, Prop. 28)

Si $Q(A)=0$, les valeurs propres de $A$ sont **parmi** les racines de $Q$ : on obtient seulement les valeurs propres possibles. Il faut ensuite tester chaque racine $r$, par exemple en résolvant $(A-rI_n)X=0$. Écrire que toutes les racines sont valeurs propres est une grave erreur.

> Donc, $\Sp(A)\subset\{\lambda\in\R\mid Q(\lambda)=0\}$.

!! **6. Lire le spectre sur une diagonalisation** (chapitre 4, Prop. 38 (iii) ; Prop. 27, HP ?)

Si $A=PDP^{-1}$ avec $P$ inversible et $D$ diagonale, le spectre de $A$ est l'ensemble des coefficients diagonaux de $D$. Plus généralement, deux matrices semblables ont le même spectre (HP ?).

!! **7. Trouver des vecteurs propres « à l'œil »** (chapitre 4, Déf. 9 et Prop. 31 ; non explicite dans le cours)

Si $AX=\lambda X$ avec $X\neq0$, alors $\lambda\in\Sp(A)$. Pour être sûr de les avoir toutes : une matrice d'ordre $n$ a au plus $n$ valeurs propres distinctes. Donc, si l'on en trouve $n$ distinctes, le spectre est complet.

!! **8. Tester $0$** (chapitre 4, Prop. 25)

$0\in\Sp(A)$ si et seulement si $A$ n'est pas inversible.`,
    },
    {
      id: 'methodes-matrice-diagonalisable',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Méthodes : montrer qu'une matrice est diagonalisable",
      motsCles: ['méthodes', 'diagonalisable', 'diagonalisation', 'théorème spectral', 'symétrique', 'valeurs propres distinctes', 'sous-espaces propres', 'base de vecteurs propres', 'PDP⁻¹'],
      source: 'Cours, chapitre 4',
      corps: String.raw`Pour une matrice $A\in\mathcal{M}_n(\R)$.

!! **1. Matrice symétrique** (chapitre 4, Prop. 44 : théorème spectral)

Le réflexe dès que l'énoncé dit « sans calcul » : si $^t\!A=A$, $A$ est diagonalisable. Le théorème ne donne ni les valeurs propres ni les sous-espaces propres.

> $^t\!A=A$, donc $A$ est symétrique.
> Donc, par théorème spectral, $A$ est diagonalisable.

!! **2. $n$ valeurs propres distinctes** (chapitre 4, Prop. 39, HP ?)

Si $A$, d'ordre $n$, a $n$ valeurs propres distinctes, alors $A$ est diagonalisable et chaque sous-espace propre est de dimension 1. Cas typique : une matrice triangulaire dont les coefficients diagonaux sont tous différents.
Résumer la preuve en une phrase : les $n$ vecteurs propres associés forment une famille libre (Prop. 30) de $n$ vecteurs, donc une base de $\mathcal{M}_{n,1}(\R)$.

!! **3. Somme des dimensions des sous-espaces propres égale à $n$** (chapitre 4, Prop. 36, HP ?)

Le plan de travail standard :
• déterminer les valeurs propres de $A$ ;
• déterminer une base de chaque sous-espace propre, et donc sa dimension ;
• calculer $\sum\limits_{\lambda\in\Sp(A)}\dim(E_\lambda(A))$ et le comparer à $n$ ;
• conclure.

> Par théorème (toute famille résultant de la concaténation des bases des sous-espaces propres de $A$ étant libre dans l'espace vectoriel de dimension $n$ $\mathcal{M}_{n,1}(\R)$, une telle famille constitue, par théorème, une base de $\mathcal{M}_{n,1}(\R)$ constituée de vecteurs propres de $A$ si et seulement si elle comporte $n$ vecteurs), on a : $\dots$

!! **4. Une base de vecteurs propres** (chapitre 4, Prop. 34 et Prop. 35)

La version au programme de la méthode 3. On concatène les bases des sous-espaces propres : la famille obtenue est libre (Prop. 30). Si elle compte $n$ vecteurs, c'est une base de $\mathcal{M}_{n,1}(\R)$ (chapitre 3, Prop. 41 (v)). Donc, $A$ est diagonalisable.

!! **5. Par la définition : $A=PDP^{-1}$** (chapitre 4, Déf. 12)

Quand l'énoncé donne $P$ et $D$ : on montre que $P$ est inversible, puis que $A=PDP^{-1}$. Il est souvent plus rapide de vérifier $AP=PD$, ce qui revient au même puisque $P$ est inversible (non explicite dans le cours).

> $P$ est inversible, $D$ est diagonale et $A=PDP^{-1}$.
> Donc, par définition, $A$ est diagonalisable.

!! **6. Cas immédiats**

• Toute matrice diagonale est diagonalisable : $D=I_nDI_n^{-1}$ (chapitre 4, Exemple 18).
• Une matrice semblable à une matrice diagonalisable est diagonalisable (chapitre 4, Prop. 33, transitivité, HP).`,
    },
    {
      id: 'methodes-matrice-non-diagonalisable',
      ajoute: '2026-11-19',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Méthodes : montrer qu'une matrice n'est pas diagonalisable",
      motsCles: ['méthodes', 'non diagonalisable', 'une seule valeur propre', 'raisonnement par l\'absurde', 'nilpotente', 'sous-espaces propres', 'spectre vide'],
      source: 'Cours, chapitre 4',
      corps: String.raw`Pour une matrice $A\in\mathcal{M}_n(\R)$.

!! **1. Une seule valeur propre, et $A$ n'est pas $\lambda I_n$** (chapitre 4, Prop. 40, HP)

Si $\Sp(A)=\{\lambda\}$, alors $A$ est diagonalisable si et seulement si $A=\lambda I_n$. Donc, si $A$ n'a qu'une valeur propre et n'est pas diagonale, elle n'est pas diagonalisable. Le raisonnement-type :

> On raisonne par l'absurde et on suppose que $A$ est diagonalisable.
> Alors, par définition, on dispose de $P\in\mathcal{M}_n(\R)$ inversible et de $D\in\mathcal{M}_n(\R)$ diagonale dont tous les coefficients diagonaux sont égaux à $\lambda$ telles que $A=PDP^{-1}$.
> On en déduit que : $A=P(\lambda I_n)P^{-1}=\lambda PP^{-1}=\lambda I_n$.
> On fait alors apparaître une contradiction (en mettant en évidence un coefficient non diagonal non nul de $A$).

!! **2. Pas assez de vecteurs propres** (chapitre 4, Prop. 35 et Remarque 28 ; Prop. 36, HP ?)

On détermine une base de chaque sous-espace propre. Si, après concaténation, la famille obtenue compte moins de $n$ vecteurs, ce n'est pas une base de $\mathcal{M}_{n,1}(\R)$ : $A$ n'est pas diagonalisable. Avec la Prop. 36 (HP ?) : $\sum\limits_{\lambda\in\Sp(A)}\dim(E_\lambda(A))<n$.

!! **3. Matrice nilpotente non nulle** (chapitre 4, Exercice 18)

Si $A^p=0$ pour un certain $p$ et $A\neq0$ : $X^p$ est un polynôme annulateur, donc $\Sp(A)\subset\{0\}$. Si $A$ était diagonalisable, on aurait $A=P\,0\,P^{-1}=0$ : contradiction. C'est un cas particulier de la méthode 1, à rédiger par l'absurde.

!! **4. Spectre vide** (non explicite dans le cours)

Si $\Sp(A)=\emptyset$, $A$ n'a aucun vecteur propre, donc aucune base de vecteurs propres : $A$ n'est pas diagonalisable (chapitre 4, Prop. 34). Exemple : $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$.`,
    },
    // Cahier, p. 10
    {
      id: 'spectre-ordre-2',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Déterminer le spectre d'une matrice carrée d'ordre 2",
      motsCles: ['valeurs propres', 'déterminant', 'inversible'],
      corps: String.raw`!! • Déterminons le spectre de $B=\begin{pmatrix}2&1\\1&2\end{pmatrix}$

Soit $\lambda\in\R$.
$B\in M_2(\R)$
Alors :
$$\begin{aligned}\lambda\in\Sp(B)&\underset{(1)}{\Longleftrightarrow}\text{« }B-\lambda I_2\text{ n'est pas inversible »}\\&\underset{(2)}{\Longleftrightarrow}\det(B-\lambda I_2)=0\\&\Longleftrightarrow\det\left(\begin{pmatrix}2-\lambda&1\\1&2-\lambda\end{pmatrix}\right)=0\\&\Longleftrightarrow\lambda=1\text{ ou }\lambda=3\\&\Longleftrightarrow\lambda\in\{1;3\}\end{aligned}$$

$(1)$ : Par théorème
$(2)$ : Par caractérisation de l'inversibilité des matrices carrées par le déterminant

Donc, d'après les équivalences précédentes,
[[$\Sp(B)=\{1;3\}$]]`,
    },

    // Cahier, p. 11 et page suivante
    {
      id: 'spectre-sans-sous-espaces-propres',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Déterminer le spectre d'une matrice carrée sans les sous-espaces propres associés",
      motsCles: ['valeurs propres', 'rang', 'pivot', 'inversible'],
      corps: String.raw`!! • Déterminons le spectre de $C=\begin{pmatrix}0&0&2\\0&1&1\\1&0&-1\end{pmatrix}$

Soit $\lambda\in\R$.
On a :
$$\begin{aligned}C\in M_3(\R)\text{ et }\rg(C-\lambda I_3)&=\rg\left(\begin{pmatrix}-\lambda&0&2\\0&1-\lambda&1\\1&0&-1-\lambda\end{pmatrix}\right)\\&=\dots\quad(\text{Pivot})\\&=\rg\left(\begin{pmatrix}1&0&-1-\lambda\\\rouge{0}&1-\lambda&1\\\rouge{0}&\rouge{0}&-\lambda^2-\lambda+2\end{pmatrix}\right)\end{aligned}$$

On a :
$$\begin{aligned}\lambda\in\Sp(C)&\underset{(1)}{\Longleftrightarrow}\rg(C-\lambda I_3)<3\\&\underset{(2)}{\Longleftrightarrow}\rg\left(\begin{pmatrix}1&0&-1-\lambda\\\rouge{0}&1-\lambda&1\\\rouge{0}&\rouge{0}&-\lambda^2-\lambda+2\end{pmatrix}\right)<3\\&\underset{(3)}{\Longleftrightarrow}\text{« }\begin{pmatrix}1&0&-1-\lambda\\\rouge{0}&1-\lambda&1\\\rouge{0}&\rouge{0}&-\lambda^2-\lambda+2\end{pmatrix}\text{ n'est pas inversible »}\\&\underset{(4)}{\Longleftrightarrow}1=0\text{ ou }1-\lambda=0\text{ ou }-\lambda^2-\lambda+2=0\\&\Longleftrightarrow\dots\\&\Longleftrightarrow\lambda\in\{-2;1\}\end{aligned}$$

$(1)$ : Par théorème
$(2)$ : D'après les calculs précédents
$(3)$ : Par théorème
$(4)$ : Par théorème`,
    },

    // Cahier, p. 12 et page suivante. Suite attendue (fin de la photo : E_0(J)).
    {
      id: 'spectre-avec-sous-espaces-propres',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Déterminer le spectre d'une matrice carrée donnée, avec les sous-espaces propres associés",
      motsCles: ['valeurs propres', 'sous-espaces propres', 'système de Cramer', 'pivot', 'Vect'],
      corps: String.raw`!! • Déterminons le spectre de $J=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$ et les sous-espaces propres associés

Soit $\lambda\in\R$.
Soit $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\R)$

On a :
$$\begin{aligned}(J-\lambda I_3)X=0_{M_{3,1}(\R)}&\Longleftrightarrow\dots\quad(\text{Pivot})\\&\Longleftrightarrow\begin{cases}x+(1-\lambda)y+z=0\\\lambda y-\lambda z=0\\\lambda(3-\lambda)z=0\end{cases}\end{aligned}$$
et ce pour tout $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\R)$

On a :
$$\begin{aligned}\lambda\in\Sp(J)&\Longleftrightarrow\text{« Le système linéaire homogène }(J-\lambda I_3)X=0_{M_{3,1}(\R)}\text{ n'est pas de Cramer »}\\&\Longleftrightarrow1=0\text{ ou }\lambda=0\text{ ou }\lambda(3-\lambda)=0\\&\Longleftrightarrow\lambda\in\{0;3\}\end{aligned}$$

Donc, $\Sp(J)=\{0;3\}$

Déterminons les sous-espaces propres de $J$.

!! $\odot$ __Déterminons $E_0(J)$ :__

Soit $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\R)$

Alors :
$$\begin{aligned}X\in E_0(J)&\Longleftrightarrow JX=0X\\&\underset{(1)}{\Longleftrightarrow}\begin{cases}x+(1-0)y+z=0\\0y-0z=0\\0(3-0)z=0\end{cases}\\&\Longleftrightarrow X=y\begin{pmatrix}-1\\1\\0\end{pmatrix}+z\begin{pmatrix}-1\\0\\1\end{pmatrix}\end{aligned}$$
Donc, $E_0(J)=\Vect\left(\begin{pmatrix}-1\\1\\0\end{pmatrix},\begin{pmatrix}-1\\0\\1\end{pmatrix}\right)$`,
    },

    // Cahier, 1 photo : 0 valeur propre de J
    {
      id: 'reel-valeur-propre',
      ajoute: '2026-11-20',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Montrer qu'un réel est valeur propre d'une matrice donnée",
      motsCles: ['valeur propre', 'vecteur propre', 'définition', 'JX=λX', 'il existe X non nul'],
      source: 'Question 1',
      corps: String.raw`1) Posons $X=\begin{pmatrix}1\\-1\\0\end{pmatrix}$

Alors :
$$\begin{aligned}JX&=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}\begin{pmatrix}1\\-1\\0\end{pmatrix}\\&=\begin{pmatrix}0\\0\\0\end{pmatrix}\\&=0\cdot\begin{pmatrix}1\\-1\\0\end{pmatrix}\\&=0\cdot X\end{aligned}$$
De plus :
$$\begin{cases}J\in M_3(\R)\\X\in M_{3,1}(\R)\setminus\left\{0_{M_{3,1}(\R)}\right\}\text{ car }1\neq0\\0\in\R\end{cases}$$

On a montré :
$$\exists X\in M_{3,1}(\R)\setminus\left\{0_{M_{3,1}(\R)}\right\},\ JX=0X$$
Donc, par définition, [[$0$ est valeur propre de $J$.]]`,
    },

    // Cahier, 2 photos : diagonalisation effective de J (suite de l'ex 16)
    {
      id: 'diagonalisation-effective',
      ajoute: '2026-11-20',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Diagonalisation effective d'une matrice diagonalisable",
      motsCles: ['diagonaliser', 'diagonalisable', 'PDP⁻¹', 'base de vecteurs propres', 'concaténation', 'famille libre', 'matrice de passage', 'sous-espaces propres', 'Prop 34'],
      source: 'Question 2',
      corps: String.raw`2) Par hypothèse, $J=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}$

D'après ex 16, $\Sp(J)=\{0;3\}$, $E_0(J)=\Vect\left(\begin{pmatrix}-1\\1\\0\end{pmatrix},\begin{pmatrix}-1\\0\\1\end{pmatrix}\right)$
$E_3(J)=\Vect\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$

Or, $\begin{cases}-2\neq0\\2\neq0\end{cases}$
Donc, par théorème,
$$\begin{cases}E_0(J)=\Vect\left((-2)\begin{pmatrix}-1\\1\\0\end{pmatrix},(-2)\begin{pmatrix}-1\\0\\1\end{pmatrix}\right)\\E_3(J)=\Vect\left(2\begin{pmatrix}1\\1\\1\end{pmatrix}\right)\end{cases}$$

Donc :
$$\begin{cases}E_0(J)=\Vect\left(\begin{pmatrix}2\\-2\\0\end{pmatrix},\begin{pmatrix}2\\0\\-2\end{pmatrix}\right)\\E_3(J)=\Vect\left(\begin{pmatrix}2\\2\\2\end{pmatrix}\right)\end{cases}$$

Soit $(a,b)\in\R^2$.
On suppose :
$$a\begin{pmatrix}2\\-2\\0\end{pmatrix}+b\begin{pmatrix}2\\0\\-2\end{pmatrix}=0_{E_0(J)}$$
Donc,
$$\begin{pmatrix}2a+2b\\-2a\\-2b\end{pmatrix}=\begin{pmatrix}0\\0\\0\end{pmatrix}$$
Donc, $\begin{cases}a=0\\b=0\end{cases}$
Donc :
$$a\begin{pmatrix}2\\-2\\0\end{pmatrix}+b\begin{pmatrix}2\\0\\-2\end{pmatrix}=0_{E_0(J)}\Longrightarrow\begin{cases}a=0\\b=0\end{cases}$$
et ce pour tout $(a,b)\in\R^2$.
Donc, $\left(\begin{pmatrix}2\\-2\\0\end{pmatrix},\begin{pmatrix}2\\0\\-2\end{pmatrix}\right)$ est libre dans $E_0(J)$.

De plus, $\left(\begin{pmatrix}2\\2\\2\end{pmatrix}\right)$ est libre dans $E_3(J)$ en tant que famille réduite à un unique vecteur non nul de $E_3(J)$.
Par ailleurs, $0\neq3$ et $J\in M_3(\R)$.
Donc, par théorème, (concaténation de familles libres issues de sous-espaces propres associés à des valeurs propres distinctes),
$$\left(\begin{pmatrix}2\\-2\\0\end{pmatrix},\begin{pmatrix}2\\0\\-2\end{pmatrix},\begin{pmatrix}2\\2\\2\end{pmatrix}\right)\text{ est libre}$$
dans $M_{3,1}(\R)$.
Or $\operatorname{card}\left(\left(\begin{pmatrix}2\\-2\\0\end{pmatrix},\begin{pmatrix}2\\0\\-2\end{pmatrix},\begin{pmatrix}2\\2\\2\end{pmatrix}\right)\right)=3$ et $\dim(M_{3,1}(\R))=3$

Donc, par théorème, $\left(\begin{pmatrix}2\\-2\\0\end{pmatrix},\begin{pmatrix}2\\0\\-2\end{pmatrix},\begin{pmatrix}2\\2\\2\end{pmatrix}\right)$ est une base de $M_{3,1}(\R)$, et cette base est constituée de vecteurs propres de la matrice $J$ associés aux valeurs propres $0$, $0$, $3$, dans cet ordre-là.
Donc, par théorème, $J$ est diagonalisable (Prop 34)
De plus, par théorème, [[si on pose $\begin{cases}P=\begin{pmatrix}2&2&2\\-2&0&2\\0&-2&2\end{pmatrix}\\D=\begin{pmatrix}0&0&0\\0&0&0\\0&0&3\end{pmatrix}\end{cases}$
__alors__ $P$ est inversible (en tant que matrice de passage de la base canonique de $M_{3,1}(\R)$ à la base propre susmentionnée et a pour première ligne $(2\ 2\ 2)$)
__et__ $D$ est une matrice diagonale dont les coefficients diagonaux sont rangés dans l'ordre croissant
__et__ $J=PDP^{-1}$]]`,
    },

    // Cahier, 2 photos : racine d'un polynôme annulateur, valeur propre 1 de M
    {
      id: 'racine-annulateur-valeur-propre',
      ajoute: '2026-11-20',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: "Racine d'un polynôme annulateur : valeur propre et sous-espace propre",
      motsCles: ['polynôme annulateur', 'racine', 'valeur propre', 'sous-espace propre', 'système homogène', 'solution non nulle', 'Vect', 'E_1(M)'],
      corps: String.raw`Soit $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\R)$.

Alors :
$$\begin{aligned}MX=1X&\Longleftrightarrow\begin{cases}2x-y-z=x\\-x+2y+z=y\\x-y=z\end{cases}\\&\Longleftrightarrow\begin{cases}x-y-z=0\\-x+y+z=0\\x-y-z=0\end{cases}\\&\Longleftrightarrow\begin{cases}x-y-z=0&\\0=0&L_2\leftarrow L_2+L_1\\0=0&L_3\leftarrow L_3-L_1\end{cases}\\&\Longleftrightarrow x-y-z=0\\&\Longleftrightarrow x=y+z\\&\Longleftrightarrow X=\begin{pmatrix}y+z\\y\\z\end{pmatrix}\\&\Longleftrightarrow X=y\begin{pmatrix}1\\1\\0\end{pmatrix}+z\begin{pmatrix}1\\0\\1\end{pmatrix}\end{aligned}$$

Donc, ==le système linéaire homogène $MX=1X$ d'inconnue $X\in M_{3,1}(\R)$ possède au moins une solution non nulle==
Donc, ==$1$ est valeur propre de $M$==
De plus, les calculs précédents donnent :
$$E_1(M)=\Vect\left(\begin{pmatrix}1\\1\\0\end{pmatrix},\begin{pmatrix}1\\0\\1\end{pmatrix}\right)$$`,
    },

    {
      id: 'methode-construction-espace-probabilise',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: 'Construire un espace probabilisé adéquat : squelette de rédaction',
      motsCles: ['méthode', 'espace probabilisé', 'univers', 'tribu', 'probabilité uniforme', 'équiprobabilité', 'card(A)/card(Ω)'],
      source: 'Cours, Méthode (abrégée)',
      corps: String.raw`!! **Sans construction**

« On se place dans un espace probabilisé fini $(\Omega,\mathcal{T},\P)$ adéquat / modélisant la présente expérience aléatoire. »

!! **Construction** (équiprobabilité « globale », $\P(A)=\dfrac{\operatorname{card}(A)}{\operatorname{card}(\Omega)}$)

– __Univers $\Omega$__ : « L'expérience aléatoire consistant à …, une issue peut être modélisée par… Ainsi, l'ensemble univers $\Omega$ peut être modélisé par l'ensemble des… »
– __Tribu__ : « $\Omega$ étant fini, toute partie de $\Omega$ a droit au statut d'événement. On se place dans l'espace probabilisable fini $(\Omega,\mathcal{P}(\Omega))$ ».
– __Probabilité $\P$__ : « Les boules étant supposées indiscernables au toucher/les tirage s'effectuant au hasard/l'urne étant opaque, nous nous trouvons en situation d'équiprobabilité et nous pouvons donc munir l'espace probabilisable fini $(\Omega,\mathcal{P}(\Omega))$ de la probabilité uniforme, que l'on notera $\P$. »
– __Conclusion__ : « On se placera dans l'espace probabilisé $(\Omega,\mathcal{P}(\Omega),\P)$ ainsi construit. »`,
    },
    // Probabilités, photos 1 et 2
    {
      id: 'construire-espace-probabilise-fini',
      ajoute: '2026-11-09',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: String.raw`Construire un espace probabilisé fini $(\Omega,\mathcal{P}(\Omega),\P)$`,
      motsCles: ['modélisation', 'univers', 'équiprobabilité', 'probabilité uniforme', 'coefficients binomiaux', 'tirage simultané'],
      corps: String.raw`!! Construisons un espace probabilisé $(\Omega,\mathcal{P}(\Omega),\P)$ modélisant la présente expérience aléatoire.

||$\Omega$||> $\odot$ L'expérience aléatoire consistant à tirer simultanément 4 boules différenciées par leur numéro d'une urne comportant 6 boules différentes, une issue peut être modélisée par une 4-combinaison de $\llbracket1;6\rrbracket$, modélisant l'ensemble des boules présentes dans l'urne.
Donc, l'ensemble des issues peut être modélisé par l'ensemble des 4-combinaisons de $\llbracket1;6\rrbracket$

> $\odot$ D'après le $\odot$ précédent, par définition même des coefficients binomiaux, $\Omega$ est un ensemble fini de cardinal $\binom{6}{4}$.
Donc, $\Omega$ est au plus dénombrable
Donc, toute partie de $\Omega$ a droit au statut d'événement.

> Nous pouvons envisager l'espace probabilisable $(\Omega,\mathcal{P}(\Omega))$

||$\P$||> $\odot$ Le tirage s'effectuant « au hasard » dans une urne « opaque » contenant des boules « indiscernables au toucher », nous pouvons alors supposer que nous nous trouvons dans une situation d'équiprobabilité.
Nous pouvons alors munir l'espace probabilisable $(\Omega,\mathcal{P}(\Omega))$ de la probabilité uniforme notée $\P$.

Donc, [[l'espace probabilisé $(\Omega,\mathcal{P}(\Omega),\P)$ ainsi construit modélise la présente expérience aléatoire.]]`,
    },
    {
      id: 'probabilite-equiprobabilite-cardinaux',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: 'Calculer une probabilité par équiprobabilité',
      motsCles: ['probabilité uniforme', 'équiprobabilité', 'cardinal', 'card(A)/card(Ω)', 'coefficients binomiaux', 'symétrie', 'tirage simultané', 'Exercice 9'],
      source: 'Exercice 9, question 2)',
      corps: String.raw`!! **Exercice 9 :** On considère l'expérience aléatoire consistant à tirer au hasard simultanément 4 boules dans une urne opaque contenant 6 boules indiscernables au toucher numérotées de 1 à 6.
2) Calculer la probabilité d'obtenir les boules 1, 2 et 3 au niveau du tirage.

2) Notons $A$ l'événement $A$ : « Obtenir les boules 1, 2 et 3 lors du tirage ».
$\P$ étant la probabilité uniforme sur $(\Omega,\mathcal{P}(\Omega))$, par théorème,
$$\P(A)=\frac{\operatorname{Card}(A)}{\operatorname{Card}(\Omega)}$$
Or, $\odot$ D'après 1),
$$\begin{aligned}\operatorname{Card}(\Omega)&=\binom{6}{4}\\&=\binom{6}{6-4}\\&\underset{(1)}{=}\binom{6}{2}\\&\underset{(2)}{=}\frac{6(6-1)}{2}\\&=15\end{aligned}$$
$(1)$ : Par symétrie des coefficients binomiaux
$(2)$ : Par propriété

$\odot$ Déterminons $\operatorname{Card}(A)$.
On a, par définition de $A$ et de $\Omega$ :
$$A=\{\{1;2;3;4\};\{1;2;3;5\};\{1;2;3;6\}\}$$
Ainsi, $\operatorname{Card}(A)=3$

Donc, $$\begin{aligned}\P(A)&=\frac{3}{15}\\&=\frac{1}{5}\end{aligned}$$
Ainsi, [[la probabilité d'obtenir les boules 1, 2 et 3 lors du tirage vaut $1/5$.]]`,
    },

    // Probabilités, photo 3
    {
      id: 'quasi-impossibilite-que-des-pile',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: 'Modéliser un événement puis montrer qu\'il est quasi-impossible (encadrement)',
      motsCles: ['événement', 'intersection', 'réalisé', 'Pile', 'quasi-impossible', 'croissance de P', 'indépendance mutuelle', 'encadrement', 'unicité de la limite', 'Exemple 19'],
      source: 'Cours, Exemple 19',
      corps: String.raw`!! **Exemple 19 :** Soit $p\in\,]0,1[$.
On considère l'expérience aléatoire consistant à lancer indéfiniment une même pièce de monnaie amenant Pile à chaque lancer avec la probabilité $p$.
Montrer qu'il est quasi-impossible de n'obtenir que des Pile.

On se place dans un espace probabilisé $(\Omega,\mathcal{T},\P)$ adéquat.
On note $T$ : « N'obtenir que des Pile. »
On note, pour tout $i\in\N^*$, $P_i$ : « Obtenir Pile au $i$ème lancer. »
Alors, $T$ est réalisé si et seulement si, pour tout $i\in\N^*$, $P_i$ est réalisé
Donc :
$$T=\bigcap_{i=1}^{+\infty}P_i$$
Or, si, pour tout $i\in\N^*$, $P_i$ est réalisé, alors, pour tout $n\in\N^*$, pour tout $i\in\llbracket1,n\rrbracket$, $P_i$ est réalisé.
Donc :
$$\forall n\in\N^*,\ \bigcap_{i=1}^{+\infty}P_i\subset\bigcap_{i=1}^{n}P_i$$
Donc :
$$\forall n\in\N^*,\ T\subset\bigcap_{i=1}^{n}P_i$$
Donc, par croissance et positivité de $\P$ :
$$\forall n\in\N^*,\ 0\leqslant\P(T)\leqslant\P\left(\bigcap_{i=1}^{n}P_i\right)$$
Or, __par indépendance mutuelle des $P_i$__ ($i\in\N^*$) (induite par l'indépendance des lancers) :
$$\forall n\in\N^*,\ \P\left(\bigcap_{i=1}^{n}P_i\right)=\prod_{i=1}^{n}\P(P_i)$$
Donc :
$$\forall n\in\N^*,\ \P\left(\bigcap_{i=1}^{n}P_i\right)=\prod_{i=1}^{n}p=p^n$$
Ainsi :
$$\forall n\in\N^*,\ 0\leqslant\P(T)\leqslant p^n$$
Or, $\lim\limits_{n\to+\infty}0=0$ et, par théorème, comme $p\in\,]-1,1[$, $\lim\limits_{n\to+\infty}p^n=0$.
Donc, d'après le théorème d'encadrement, $\lim\limits_{n\to+\infty}\P(T)=0$.
Or, $\lim\limits_{n\to+\infty}\P(T)=\P(T)$.
Donc, __par unicité de la limite__, $\P(T)=0$.
Ainsi, [[il est quasi-impossible de n'obtenir que des Pile.]]`,
    },

    // Probabilités, corrigé du professeur (remplace la version du cahier)
    {
      id: 'principe-multiplicatif',
      ajoute: '2026-11-09',
      modifie: '2026-11-13',
      domaine: 'probabilites',
      chapitre: 'Dénombrement',
      titre: 'Utiliser le principe multiplicatif',
      motsCles: ['cardinal', 'anagrammes', 'combinaisons', 'permutations', 'coefficients binomiaux'],
      source: 'Corrigé, question 2',
      corps: String.raw`Le mot MATHEMATIQUES est un mot de 13 lettres constitué de 2 lettres M, 2 lettres A, 2 lettres T, 2 lettres E, 1 lettre H, 1 lettre I, 1 lettre Q, 1 lettre U et 1 lettre S.
Un anagramme du mot MATHEMATIQUES est entièrement déterminé par :

• le choix de l'emplacement des 2 lettres M parmi les 13 emplacements possibles : il y a autant de tels choix qu'il y a de 2-combinaison de l'ensemble $\llbracket1,13\rrbracket$, à savoir, par définition même des coefficients binomiaux, $\dbinom{13}{2}$ ;
• ce choix étant fait, par le choix de l'emplacement des 2 lettres A parmi les 11 emplacements possibles restants : il y a $\dbinom{11}{2}$ tels choix ;
• ces choix étant faits, par le choix de l'emplacement des 2 lettres T parmi les 9 emplacements possibles restants : il y a $\dbinom{9}{2}$ tels choix ;
• ces choix étant faits, par le choix de l'emplacement des 2 lettres E parmi les 7 emplacements possibles restants : il y a $\dbinom{7}{2}$ tels choix ;
• ces choix étant faits, par le choix d'une permutation de l'ensemble des lettres « célibataires » H, I, Q, U et S : il y a autant de tels choix qu'il y a de permutations d'un ensemble de cardinal 5 à savoir, par théorème, $5!=120$.

Ainsi, par théorème (__principe multiplicatif__),
[[il y a $\dbinom{13}{2}\dbinom{11}{2}\dbinom{9}{2}\dbinom{7}{2}5!=389188800$ anagrammes du mot MATHEMATIQUES.]]`,
    },

    // Probabilités, corrigé du professeur (remplace la version du cahier)
    {
      id: 'principe-additif',
      ajoute: '2026-11-09',
      modifie: '2026-11-13',
      domaine: 'probabilites',
      chapitre: 'Dénombrement',
      titre: 'Utiliser le principe additif',
      motsCles: ['cardinal', 'union disjointe', 'combinaisons', 'cartes', 'couleur', 'coefficients binomiaux'],
      source: 'Corrigé, exercice 6',
      corps: String.raw`Notons $\mathsf{T}$ l'ensemble des tirages amenant 5 cartes de la même couleur.
Notons $\mathsf{R}$ l'ensemble des tirages amenant 5 cartes de couleur rouge.
Notons $\mathsf{N}$ l'ensemble des tirages amenant 5 cartes de couleur noire.
Rouge et noir étant les seules couleurs présentes dans le paquet de cartes, nous avons :
$$\mathsf{T}=\mathsf{R}\cup\mathsf{N}$$

Il y a autant d'éléments dans $\mathsf{R}$ qu'il y a de 5-combinaisons de tout ensemble de cardinal 26 modélisant les 26 cartes de couleur rouge, à savoir, par définition même des coefficients binomiaux, $\dbinom{26}{5}$.
Ainsi, $\operatorname{card}(\mathsf{R})=\dbinom{26}{5}$.
De même, le paquet de cartes comportant également 26 cartes de couleur noire, $\mathsf{N}$ est un ensemble fini et $\operatorname{card}(\mathsf{N})=\dbinom{26}{5}$.
De plus, $\mathsf{T}=\mathsf{R}\cup\mathsf{N}$ et $\mathsf{R}\cap\mathsf{N}=\varnothing$.
Donc, par théorème (__principe additif__), $\mathsf{T}$ est un ensemble fini et :
$$\operatorname{card}(\mathsf{T})=\operatorname{card}(\mathsf{R})+\operatorname{card}(\mathsf{N})=\binom{26}{5}+\binom{26}{5}=2\binom{26}{5}$$

Ainsi, [[$2\dbinom{26}{5}$ amènent 5 cartes de la même couleur.]]`,
    },

    {
      id: 'methodes-limite-fonction',
      ajoute: '2026-11-19',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: "Méthodes : déterminer la limite d'une fonction",
      motsCles: ['méthodes', 'limite', 'forme indéterminée', 'FI', 'composition', 'croissances comparées', 'taux d\'accroissement', 'limites usuelles', 'quantité conjuguée', 'équivalents', 'encadrement', 'gendarmes', 'comparaison', 'limite monotone', 'développement limité'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **1. Opérations sur les limites** (chapitre 1, § 1.2)

On applique les règles de somme, produit, inverse et quotient, en le disant sur la copie : « par somme », « par produit », « par quotient ». Quatre cas ne permettent pas de conclure, les formes indéterminées : « $0\times\infty$ », « $+\infty+(-\infty)$ », « $\frac{0}{0}$ », « $\frac{\infty}{\infty}$ ». Ne jamais les écrire sur une copie : on lève l'indétermination avec l'une des méthodes 4 à 10.

!! **2. Composition** (chapitre 1, Prop. 4)

Pour $g(u(x))$ : on cherche d'abord la limite de $u$ (le niveau du bas), puis celle de $g$ en ce point (le niveau du haut). Les deux étapes doivent apparaître sur la copie.

> Or, $\lim\limits_{x\to x_0}u(x)=y_0$ et $\lim\limits_{y\to y_0}g(y)=c$.
> Donc, par composition, $\lim\limits_{x\to x_0}g(u(x))=c$.

!! **3. Continuité** (chapitre 1, Déf. 12)

Si $x_0\in\mathcal{D}f$ et que $f$ est continue en $x_0$, alors $\lim\limits_{x\to x_0}f(x)=f(x_0)$ : on remplace simplement $x$ par $x_0$.

!! **4. Factoriser par le terme prédominant, croissances comparées** (chapitre 1, Prop. 9 et Prop. 10)

On met en facteur le terme qui « l'emporte », puis on conclut par croissances comparées : l'exponentielle l'emporte sur les puissances, qui l'emportent sur le logarithme. Une fonction polynomiale a, en $\pm\infty$ seulement, la même limite que son monôme de plus haut degré.

!! **5. Propriétés des fonctions de référence** (chapitre 1, § 1.5.2)

On transforme l'écriture avec les règles de calcul de $\ln$ et $\exp$. Par exemple : $\ln(2x+1)-\ln(x+1)=\ln\left(\dfrac{2x+1}{x+1}\right)$, puis composition.

!! **6. Taux d'accroissement, limites usuelles** (chapitre 1, Prop. 11 et Déf. 15)

On reconnaît $\dfrac{f(x)-f(x_0)}{x-x_0}$, qui tend vers $f'(x_0)$ si $f$ est dérivable en $x_0$. Les limites usuelles en sont des cas particuliers :
$\lim\limits_{x\to0}\dfrac{e^x-1}{x}=1$ ; $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=1$ ; $\lim\limits_{x\to1}\dfrac{\ln(x)}{x-1}=1$ ; $\forall\alpha\in\R,\ \lim\limits_{x\to0}\dfrac{(1+x)^\alpha-1}{x}=\alpha$.

!! **7. Quantité conjuguée** (chapitre 1, Remarques 24)

Pour une différence de racines, comme $\sqrt{x+4}-2$ : on multiplie et on divise par $\sqrt{x+4}+2$ pour faire apparaître $(a-b)(a+b)=a^2-b^2$, ce qui supprime la racine.

!! **8. Équivalents** (chapitre 1, Prop. 29)

Deux fonctions équivalentes en $x_0$ ont la même limite. On cherche donc un équivalent simple de $f$ (voir la fiche « Méthodes : trouver un équivalent simple »), dont on calcule la limite. Très efficace pour les produits et les quotients.

> $1-e^{x^2}\underset{x\to0}{\sim}-x^2$, donc $\dfrac{1-e^{x^2}}{x^3}\underset{x\to0^+}{\sim}-\dfrac{1}{x}$.
> Or, $\lim\limits_{x\to0^+}-\dfrac{1}{x}=-\infty$.
> Donc, par théorème, $\lim\limits_{x\to0^+}\dfrac{1-e^{x^2}}{x^3}=-\infty$.

!! **9. Développement limité à l'ordre 2** (chapitre 1, § 3)

En dernier recours, quand les méthodes précédentes échouent, par exemple quand les termes d'ordre 1 se compensent. Voir la méthode 7 de la fiche sur les équivalents.

!! **10. Inégalités** (chapitre 1, Prop. 13 et Prop. 14)

• Comparaison : si $f\leqslant g$ au voisinage de $x_0$ et $\lim\limits_{x_0}f=+\infty$, alors $\lim\limits_{x_0}g=+\infty$ ; et si $\lim\limits_{x_0}g=-\infty$, alors $\lim\limits_{x_0}f=-\infty$. Exemple : $\lfloor x\rfloor\geqslant x-1$, donc $\lfloor x\rfloor\to+\infty$ en $+\infty$.
• Encadrement (gendarmes) : si $f\leqslant g\leqslant h$ au voisinage de $x_0$ et si $f$ et $h$ ont la même limite finie, alors $g$ a aussi cette limite. Utile avec la partie entière, $\sin$, $\cos$, ou $(-1)^n$.

!! **11. Limite à gauche et à droite** (chapitre 1, Prop. 3)

Quand l'expression change de part et d'autre de $x_0$ (fonction définie par morceaux, valeur absolue, $\frac{1}{x}$, etc.) : on calcule la limite à gauche et la limite à droite. La limite en $x_0$ existe si elles sont égales, et égales à $f(x_0)$ si $f$ est définie en $x_0$. Si elles diffèrent, il n'y a pas de limite en $x_0$.

!! **12. Théorème de limite monotone** (chapitre 1, Prop. 15)

Pour montrer qu'une limite existe sans la calculer. Une fonction croissante et majorée sur $]a,b[$ a une limite finie en $b$ ; une fonction croissante non majorée tend vers $+\infty$ en $b$. Même idée pour les autres cas (décroissante, minorée, en $a$).`,
    },
    {
      id: 'methodes-equivalent-simple',
      ajoute: '2026-11-19',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Méthodes : trouver un équivalent simple',
      motsCles: ['méthodes', 'équivalent', 'équivalent simple', 'terme prédominant', 'croissances comparées', 'équivalents usuels', 'changement de variable', 'produit', 'quotient', 'puissance', 'développement limité', 'Taylor-Young'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **1. Garder le terme prédominant d'une somme** (chapitre 1, Prop. 22, Prop. 17 et Prop. 26)

Dans une somme, on repère le terme qui l'emporte sur tous les autres en $x_0$ : la somme lui est équivalente.
• En $\pm\infty$, un polynôme est équivalent à son monôme de plus haut degré ; en $0$, c'est le monôme de plus **petit** degré qui l'emporte (chapitre 1, Exemples 17, utilisable sans preuve).
• Croissances comparées : l'exponentielle l'emporte sur les puissances, qui l'emportent sur le logarithme.

> Nous avons, par croissances comparées : $x\underset{x\to+\infty}{=}o(e^x)$.
> Ainsi : $f(x)\underset{x\to+\infty}{=}e^x+o(e^x)$.
> Donc, par théorème : $f(x)\underset{x\to+\infty}{\sim}e^x$.

!! **2. Une limite finie et non nulle** (chapitre 1, Prop. 24)

Si $\lim\limits_{x\to x_0}f(x)=\ell$ avec $\ell\neq0$, alors $f(x)\underset{x\to x_0}{\sim}\ell$. En particulier, si $f$ est continue en $x_0$ et $f(x_0)\neq0$, alors $f(x)\underset{x\to x_0}{\sim}f(x_0)$. Par exemple : $\sqrt{x}\underset{x\to3}{\sim}\sqrt{3}$.
Si $\ell=0$, cela ne marche pas : on n'écrit jamais $f(x)\sim0$.

!! **3. Équivalents usuels** (chapitre 1, Prop. 25)

$e^x-1\underset{x\to0}{\sim}x$ ; $\ln(1+x)\underset{x\to0}{\sim}x$ ; $\ln(x)\underset{x\to1}{\sim}x-1$ ; $\forall\alpha\in\R,\ (1+x)^\alpha-1\underset{x\to0}{\sim}\alpha x$ ; $\sqrt{1+x}-1\underset{x\to0}{\sim}\dfrac{1}{2}x$.
Ils ne valent qu'en $0$ (en $1$ pour $\ln(x)$).

!! **4. Changement de variable** (chapitre 1, Prop. 28)

Pour utiliser un équivalent usuel avec autre chose que $x$ : on remplace $x$ par une expression $u(x)$ qui tend vers le bon point.

> $e^y-1\underset{y\to0}{\sim}y$. Or, $\lim\limits_{x\to0}x^2=0$.
> Donc, par théorème (changement de variable), $e^{x^2}-1\underset{x\to0}{\sim}x^2$.

Autre exemple : $\lim\limits_{x\to+\infty}\dfrac{1}{x^2}=0$, donc $\ln\left(1+\dfrac{1}{x^2}\right)\underset{x\to+\infty}{\sim}\dfrac{1}{x^2}$.

!! **5. Produits, quotients, puissances** (chapitre 1, Prop. 27 ; Exercice 9)

On cherche un équivalent de chaque facteur, puis on multiplie ou on divise ces équivalents. Même chose pour une puissance entière. Pour une puissance réelle (une racine par exemple), cela reste valable si les fonctions sont strictement positives : c'est l'Exercice 9, à connaître comme du cours.
Exemple : $\dfrac{3x^3-x^2+x-2}{2x^2+x+1}\underset{x\to+\infty}{\sim}\dfrac{3x^3}{2x^2}=\dfrac{3}{2}x$.

!! **6. La dérivée, quand elle ne s'annule pas** (chapitre 1, Remarques 52, non explicite au programme)

Si $f$ est dérivable en $x_0$ et $f'(x_0)\neq0$, alors $f(x)-f(x_0)\underset{x\to x_0}{\sim}f'(x_0)(x-x_0)$. C'est de là que viennent tous les équivalents usuels. Exemple : $x^n-1\underset{x\to1}{\sim}n(x-1)$.

!! **7. Un développement limité à l'ordre 2** (chapitre 1, Prop. 35 et Prop. 36)

Quand les termes d'ordre 1 se compensent. Avec Taylor-Young, ou un développement limité usuel en $0$ : si $f''(x_0)\neq0$, alors $f(x)-f(x_0)-f'(x_0)(x-x_0)\underset{x\to x_0}{\sim}\dfrac{f''(x_0)}{2}(x-x_0)^2$.
Exemple : $\ln(1+x)\underset{x\to0}{=}x-\dfrac{1}{2}x^2+o(x^2)$, donc $\ln(1+x)-x\underset{x\to0}{\sim}-\dfrac{1}{2}x^2$.

!! **8. Vérifier un équivalent donné** (chapitre 1, Prop. 23)

Pour montrer que $f(x)\underset{x\to x_0}{\sim}g(x)$, avec $g$ qui ne s'annule pas au voisinage de $x_0$ : on montre que $\lim\limits_{x\to x_0}\dfrac{f(x)}{g(x)}=1$.

!! **Pièges**

• On n'additionne jamais des équivalents : on cherche d'abord le terme prédominant de la somme (méthode 1).
• On ne compose pas un équivalent par $\ln$ ou $\exp$ : seul le changement de variable est permis (méthode 4). Dans les autres cas, revenir aux définitions (chapitre 1, Exercice 10).
• Deux fonctions qui ont la même limite ne sont pas forcément équivalentes.
• Un équivalent est local : il ne vaut qu'au point indiqué sous le $\sim$.`,
    },
    {
      id: 'memo-developpements-limites-usuels',
      ajoute: '2026-11-20',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Mémo : développements limités usuels',
      motsCles: ['mémo', 'développement limité', 'DL', 'ordre 2', 'Taylor-Young', 'petit o'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **À l'ordre 2 en 0** (chapitre 1, Prop. 36)

$$e^x\underset{x\to0}{=}1+x+\frac{1}{2}x^2+o\left(x^2\right)$$
$$\ln(1+x)\underset{x\to0}{=}x-\frac{1}{2}x^2+o\left(x^2\right)$$
$$\forall\alpha\in\R,$$
$$\begin{aligned}(1+x)^\alpha\underset{x\to0}{=}\ &1+\alpha x\\&+\frac{\alpha(\alpha-1)}{2}x^2+o\left(x^2\right)\end{aligned}$$
$$\frac{1}{1+x}\underset{x\to0}{=}1-x+x^2+o\left(x^2\right)$$
$$\sqrt{1+x}\underset{x\to0}{=}1+\frac{1}{2}x-\frac{1}{8}x^2+o\left(x^2\right)$$

!! **Taylor-Young à l'ordre 2 en $x_0$** (chapitre 1, Prop. 35)

Si $x_0\in\R$ et si $f$ est de classe $C^2$ sur un intervalle contenant $x_0$ :
$$\begin{aligned}f(x)\underset{x\to x_0}{=}\ &f(x_0)+f'(x_0)(x-x_0)\\&+\frac{f''(x_0)}{2}(x-x_0)^2\\&+o\left((x-x_0)^2\right)\end{aligned}$$

!! **Attention**

• Valables seulement en $0$.
• $o\left(x^2\right)$ peut s'écrire $x^2\varepsilon(x)$ avec $\lim\limits_{x\to0}\varepsilon(x)=0$.`,
    },
    {
      id: 'memo-equivalents-usuels',
      ajoute: '2026-11-20',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Mémo : équivalents usuels',
      motsCles: ['mémo', 'équivalent', 'équivalents usuels', 'polynôme', 'limite usuelle'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **En 0** (chapitre 1, Prop. 25)

$$e^x-1\underset{x\to0}{\sim}x\qquad\ln(1+x)\underset{x\to0}{\sim}x$$
$$\forall\alpha\in\R,\ (1+x)^\alpha-1\underset{x\to0}{\sim}\alpha x$$
$$\sqrt{1+x}-1\underset{x\to0}{\sim}\frac{1}{2}x$$

!! **En 1**

$$\ln(x)\underset{x\to1}{\sim}x-1$$

!! **Polynôme** (chapitre 1, Prop. 26)

Si $a_n\neq0$ : $\displaystyle\sum_{k=0}^n a_kx^k\underset{x\to\pm\infty}{\sim}a_nx^n$.

En $0$ : équivalent au monôme non nul de plus petit degré.

!! **Limite finie non nulle** (chapitre 1, Prop. 24)

Si $\lim\limits_{x\to x_0}f(x)=\ell$ et $\ell\neq0$ : $f(x)\underset{x\to x_0}{\sim}\ell$.

!! **Attention**

• Valables seulement au point indiqué : en $0$, et en $1$ pour $\ln(x)$.
• Avec $u(x)\to0$ à la place de $x$ : changement de variable, par exemple $e^{u(x)}-1\underset{x\to x_0}{\sim}u(x)$.
• Jamais $f(x)\sim0$. Pas de somme d'équivalents.`,
    },
    {
      id: 'memo-croissances-comparees',
      ajoute: '2026-11-20',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Mémo : croissances comparées',
      motsCles: ['mémo', 'croissances comparées', 'limite', 'négligeabilité', 'petit o', 'exponentielle', 'logarithme', 'puissance'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **Limites** (chapitre 1, Prop. 10)

$$\lim_{x\to+\infty}\frac{\ln(x)}{x}=0\qquad\lim_{x\to+\infty}\frac{x}{e^x}=0$$
$$\lim_{x\to0^+}x\ln(x)=0\qquad\lim_{x\to-\infty}xe^x=0$$

Pour tous $a>0$ et $b>0$ :
$$\lim_{x\to+\infty}\frac{\ln(x)^b}{x^a}=0\qquad\lim_{x\to+\infty}\frac{x^a}{e^{bx}}=0$$
$$\lim_{x\to0^+}x^a|\ln(x)|^b=0$$
$$\lim_{x\to-\infty}|x|^ae^{bx}=0$$

!! **Avec les petits o** (chapitre 1, Prop. 17)

Pour tous $a>0$ et $b>0$ :
$$x^a\underset{x\to+\infty}{=}o\left(e^{bx}\right)\qquad\ln(x)^b\underset{x\to+\infty}{=}o(x^a)$$
$$|\ln(x)|^b\underset{x\to0^+}{=}o\left(\frac{1}{x^a}\right)$$
$$\forall n\in\N^*,\ e^{bx}\underset{x\to-\infty}{=}o\left(\frac{1}{x^n}\right)$$

!! **À retenir**

En $+\infty$ : $\ln(x)^b\ \ll\ x^a\ \ll\ e^{bx}$.

Sur la copie : « par croissances comparées ».`,
    },
    {
      id: 'memo-formes-indeterminees',
      ajoute: '2026-11-20',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Mémo : formes indéterminées',
      motsCles: ['mémo', 'forme indéterminée', 'FI', 'limite', 'somme', 'produit', 'quotient', 'puissance'],
      source: 'Cours, chapitre 1',
      corps: String.raw`!! **Les quatre formes indéterminées** (chapitre 1, Remarques 10)

$$\text{« } 0\times\infty \text{ »}\qquad\text{« } {+\infty}+(-\infty) \text{ »}$$
$$\text{« } \frac{0}{0} \text{ »}\qquad\text{« } \frac{\infty}{\infty} \text{ »}$$

Ne jamais les écrire sur une copie.

!! **Ce qui n'est pas une forme indéterminée**

• $\ell+(\pm\infty)=\pm\infty$ ; $(+\infty)+(+\infty)=+\infty$.
• $\ell\times(\pm\infty)=\pm\infty$ si $\ell\neq0$, avec la règle des signes.
• $\dfrac{\ell}{\pm\infty}=0$ ; $\dfrac{\ell}{0^+}=\pm\infty$ si $\ell\neq0$, avec la règle des signes (le signe du dénominateur au voisinage de $x_0$ compte).

!! **Lever l'indétermination**

• « $+\infty-\infty$ », « $\frac{\infty}{\infty}$ » : factoriser par le terme prédominant, croissances comparées.
• « $0\times\infty$ » : croissances comparées, ou passer par $\ln$ et $\exp$.
• « $\frac{0}{0}$ » : taux d'accroissement, limites usuelles, équivalents.
• Différence de racines : quantité conjuguée.
• Puissance $u(x)^{v(x)}$ : écrire $e^{v(x)\ln(u(x))}$, puis chercher la limite de $v(x)\ln(u(x))$.
• En dernier recours : développement limité.`,
    },
    // Analyse, photo 1
    {
      id: 'determiner-df',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: String.raw`Déterminer $\mathcal{D}f$`,
      motsCles: ['ensemble de définition', 'domaine', 'quotient'],
      corps: String.raw`!! • Déterminons l'ensemble de définition de $f:x\mapsto\dfrac{3x^2+3x+5}{x+2}$

• $x\mapsto3x^2+3x+5$ et $x\mapsto x+2$ sont définies sur $\R$.
• $x\mapsto\dfrac{1}{x}$ ==n'est définie que== sur $\R^*$.
Donc :
$$\begin{aligned}\mathcal{D}f&=\{x\in\R\mid x+2\neq0\}\\&=\{x\in\R\mid x\neq-2\}\end{aligned}$$

Donc, [[$\mathcal{D}f=\R\setminus\{-2\}$]]`,
    },

    // Analyse, p. 2 et page suivante. b = -3 corrigé d'après le calcul (lecture : 3).
    {
      id: 'identification-coefficients',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Identification coefficients',
      motsCles: ['identification', 'polynôme', 'équivalences', 'système', 'division'],
      corps: String.raw`!! $\odot$ Déterminer $(a,b,c)\in\R^3$ tel que :
$$\forall x\in\R\setminus\{-2\},\ \frac{3x^2+3x+5}{x+2}=ax+b+\frac{c}{x+2}$$

• Soit $(a,b,c)\in\R^3$.
Alors :
$$\begin{aligned}&\forall x\in\R\setminus\{-2\},\ \frac{3x^2+3x+5}{x+2}=ax+b+\frac{c}{x+2}\\&\Longleftrightarrow\forall x\in\R\setminus\{-2\},\ \frac{3x^2+3x+5}{x+2}=\frac{(ax+b)(x+2)+c}{x+2}\\&\Longleftrightarrow\forall x\in\R\setminus\{-2\},\ 3x^2+3x+5=(ax+b)(x+2)+c\\&\Longleftrightarrow\forall x\in\R\setminus\{-2\},\ ax^2+(2a+b)x+2b+c=\dots\\&\underset{(1)}{\Longleftrightarrow}\begin{cases}a=3\\2a+b=3\\2b+c=5\end{cases}\\&\Longleftrightarrow(a,b,c)=(3,-3,11)\end{aligned}$$

$(1)$ : ==D'après le principe d'identification== « {{?}} »

Donc, en vertu des équivalences précédentes,

[[==Si on pose== $(a,b,c)=(3,-3,11)$, ==alors== $(a,b,c)\in\R^3$ et :
$$\forall x\in\R\setminus\{-2\},\ \frac{3x^2+3x+5}{x+2}=ax+b+\frac{c}{x+2}$$]]`,
    },

    // Analyse, p. 3
    {
      id: 'prolonger-par-continuite',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Prolonger par continuité',
      motsCles: ['prolongement', 'limite', 'continuité'],
      corps: String.raw`!! $\odot$ Prolonger $x\mapsto x^x$ en $0$.

• $\mathcal{D}f=\R_+^*$
• $\forall x\in\mathcal{D}f,\ f(x)=e^{x\ln(x)}$
• $\lim\limits_{0^+}f=1$

• Or, $\mathcal{D}f=\R_+^*$
• Donc, ==$\lim\limits_{0}f$ existe et vaut 1== car $0\notin\mathcal{D}f$.

• Donc, $f$ est prolongeable par continuité en $0$.

[[Si :
$$\forall x\in\R_+,\ \text{on pose }\hat{f}(x)=\begin{cases}f(x)&\text{si }x>0\\1&\text{si }x=0\end{cases},$$
alors ==$\hat{f}$ est le prolongement par continuité de $f$ en $0$.==]]`,
    },

    // Analyse, p. 4 et page suivante. Quotient par x rétabli d'après le calcul (lecture : ln(1+x)).
    {
      id: 'continuite-derivabilite-morceaux',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: "Continuité et dérivabilité d'une fonction définie par morceaux en un point",
      motsCles: ['taux d\'accroissement', 'limite à gauche', 'limite à droite', 'dérivée'],
      source: 'DS n° 2, questions 3) et 4) (b)',
      corps: String.raw`!! • Continuité de $f$ sur $]-\infty,0[\,\cup\,]0,1[$ :

Par définition :
$$\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ f(x)=\frac{-x}{(1-x)\ln(1-x)}$$
Or, $x\mapsto1-x$ est continue sur $\R$ (en tant que fonction affine) a fortiori sur $]-\infty,0[\,\cup\,]0,1[$ et $\forall x\in\,]-\infty,0[\,\cup\,]0,1[$, $1-x>0$.
De plus, $x\mapsto\ln(x)$ est continue sur $\R_+^*$.
Donc, par composition puis produit, $x\mapsto(1-x)\ln(1-x)$ est continue sur $]-\infty,0[\,\cup\,]0,1[$.
De plus :
$$\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ (1-x)\ln(1-x)\neq0$$
Enfin, $x\mapsto-x$ est continue sur $\R$ (en tant que fonction affine) a fortiori sur $]-\infty,0[\,\cup\,]0,1[$.
Ainsi, $f$ est continue sur $]-\infty,0[\,\cup\,]0,1[$ en tant que quotient de deux telles fonctions dont le dénominateur ne s'annule pas sur $]-\infty,0[\,\cup\,]0,1[$.

!! • Continuité de $f$ en $0$ :

Par définition :
$$\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ f(x)=\frac{-x}{(1-x)\ln(1-x)}$$
Or, $\lim\limits_{x\to0}(-x)=0$ et, d'après un équivalent usuel $\ln(1+x)\underset{x\to0}{\sim}x$
Donc, par théorème :
$$\ln(1-x)\underset{x\to0}{\sim}(-x)$$
De plus, $\lim\limits_{x\to0}(1-x)=1$ et $1\neq0$.
Donc, par théorème :
$$1-x\underset{x\to0}{\sim}1$$
Ainsi, par produit, puis passage à l'inverse ($x\mapsto1\times(-x)$ ne s'annulant pas sur un voisinage épointé de $0$) et produit :
$$\frac{-x}{(1-x)\ln(1-x)}\underset{x\to0}{\sim}\frac{-x}{1\times(-x)}$$
Donc, après simplifications :
$$\frac{-x}{(1-x)\ln(1-x)}\underset{x\to0}{\sim}1$$
Or, $\lim\limits_{x\to0}1=1$.
Donc, par théorème, $\lim\limits_{x\to0}\dfrac{-x}{(1-x)\ln(1-x)}=1$.
Donc, $\lim\limits_{x\to0^-}f(x)=1$ et $\lim\limits_{x\to0^+}f(x)=1$.
Or, $f(0)=1$.
Ainsi,
$$\lim_{x\to0^-}f(x)=f(0)=\lim_{x\to0^+}f(x)$$
Donc, $f$ est continue en $0$.

Continue sur $]-\infty,0[\,\cup\,]0,1[$ et en $0$, [[$f$ est continue sur $]-\infty,1[$.]]

!! • Montrons que $f$ est dérivable en $0$.

Pour ce faire, formons le taux d'accroissement de $f$ en $0$, noté $T_{f,0}$.
Nous avons :
$$\begin{aligned}\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ T_{f,0}(x)&=\frac{f(x)-f(0)}{x-0}\\&=\frac{\dfrac{-x}{(1-x)\ln(1-x)}-1}{x}\\&=-\frac{x+(1-x)\ln(1-x)}{x(1-x)\ln(1-x)}\end{aligned}$$
Or, $\lim\limits_{x\to0}(-x)=0$ et, d'après un équivalent usuel, $\ln(1+x)\underset{x\to0}{\sim}x$.
Donc, par théorème :
$$\ln(1-x)\underset{x\to0}{\sim}(-x)$$
De plus, $\lim\limits_{x\to0}(1-x)=1$ et $1\neq0$.
Donc, par théorème :
$$1-x\underset{x\to0}{\sim}1$$
Ainsi, par produit, passage à l'inverse ($x\mapsto-x^2$ ne s'annulant pas sur $\R^*$) et puis produit, après simplifications :
$$T_{f,0}(x)\underset{x\to0}{\sim}\frac{x+(1-x)\ln(1-x)}{x^2}\quad(\star)$$
Or, d'après 4) (a) :
$$\ln(1-x)\underset{x\to0}{=}-x-\frac{x^2}{2}+o\left(x^2\right)$$
Donc, par définition de la notion de négligeabilité, on dispose d'un voisinage $V_0$ de $0$ et d'une fonction $\varepsilon:V_0\to\R$ de limite nulle en $0$ tels que :
$$\forall x\in V_0,\ \ln(1-x)=-x-\frac{x^2}{2}+x^2\varepsilon(x)$$
Ainsi,
$$\begin{aligned}\forall x\in V_0\setminus\{0\},\ \frac{x+(1-x)\ln(1-x)}{x^2}&=\frac{x+(1-x)\left(-x-\dfrac{x^2}{2}+x^2\varepsilon(x)\right)}{x^2}\\&=\frac{x-x-\dfrac{x^2}{2}+x^2\varepsilon(x)+x^2+\dfrac{x^3}{2}-x^3\varepsilon(x)}{x^2}\\&=\frac{1}{2}+\frac{x}{2}+\varepsilon(x)-x\varepsilon(x)\end{aligned}$$
Or, $\lim\limits_{0}\varepsilon=0$.
Donc, par produit et somme :
$$\lim_{x\to0}\left(\frac{1}{2}+\frac{x}{2}+\varepsilon(x)-x\varepsilon(x)\right)=\frac{1}{2}+\frac{0}{2}+0-0\times0=\frac{1}{2}$$
Ainsi,
$$\lim_{x\to0}\frac{x+(1-x)\ln(1-x)}{x^2}=\frac{1}{2}$$
Ainsi, d'après $(\star)$, par théorème, $\lim\limits_{x\to0}T_{f,0}(x)$ existe, est finie et vaut $\dfrac{1}{2}$.
Donc, [[$f$ est dérivable en $0$ et $f'(0)=\dfrac{1}{2}$.]]`,
    },

    // Analyse, p. 5 et page suivante. C^2 corrigé (lecture : C_2).
    {
      id: 'taylor-young-ordre-2',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: "Taylor Young à l'ordre 2",
      motsCles: ['développement limité', 'DL2', 'classe C2', 'dérivée seconde'],
      source: 'DS n° 2, question 4) (a)',
      corps: String.raw`!! • 1ère méthode : à l'aide de la formule de Taylor-Young

Posons, pour tout $x\in\,]-\infty,1[$, $g(x)=\ln(1-x)$.
$g$ est de classe $C^2$ sur $]-\infty,1[$ en tant que composée de telles fonctions sur des intervalles adéquats et $]-\infty,1[$ est un intervalle (ouvert) contenant $0$.
Donc, __d'après la formule de Taylor-Young à l'ordre 2__, $g$ possède un développement limité à l'ordre 2 en $0$ donné par :
$$g(x)\underset{x\to0}{=}g(0)+g'(0)(x-0)+\frac{g''(0)}{2}(x-0)^2+o\left(x^2\right)$$
Or, $\forall x\in\,]-\infty,1[$, $g'(x)=\dfrac{-1}{1-x}=\dfrac{1}{x-1}$ et $g''(x)=-\dfrac{1}{(x-1)^2}$
Ainsi, $g(0)=0$ et $g'(0)=-1$ et $g''(0)=-1$.
Donc, [[le développement limité de $x\mapsto\ln(1-x)$ à l'ordre 2 en $0$ existe et est donné par :
$$\ln(1-x)\underset{x\to0}{=}-x-\frac{x^2}{2}+o\left(x^2\right)$$]]

!! • 2ème méthode : sans la formule de Taylor-Young

Par théorème (__développement limité à l'ordre 2 usuel__) :
$$\ln(1+x)\underset{x\to0}{=}x-\frac{x^2}{2}+o\left(x^2\right)$$
Or, $\lim\limits_{x\to0}(-x)=0$.
Donc, par théorème :
$$\ln(1+(-x))\underset{x\to0}{=}-x-\frac{(-x)^2}{2}+o\left((-x)^2\right)$$
Or, par parité de la fonction carrée, pour tout $x\in\R$, $(-x)^2=x^2$.
Donc :
$$\ln(1-x)\underset{x\to0}{=}-x-\frac{x^2}{2}+o\left(x^2\right)$$
Donc, si on pose $(a,b,c)=(0,-1,-1/2)$, alors $(a,b,c)\in\R^3$ et :
$$\ln(1-x)\underset{x\to0}{=}a+b(x-0)+c(x-0)^2+o\left(x^2\right)$$
Donc, [[le développement limité de $x\mapsto\ln(1-x)$ à l'ordre 2 en $0$ existe et est donné par :
$$\ln(1-x)\underset{x\to0}{=}-x-\frac{x^2}{2}+o\left(x^2\right)$$]]`,
    },

    {
      id: 'asymptotes-verticale-horizontale',
      ajoute: '2026-11-19',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Asymptotes verticale et horizontale à la courbe de $f$',
      motsCles: ['asymptote', 'asymptote verticale', 'asymptote horizontale', 'limite', 'droite', 'x = 0', 'y = 0'],
      source: 'Corrigé',
      corps: String.raw`• D'après **1) (a)**, $\lim\limits_{0^+}f=+\infty$.
Donc, [[$\mathcal{C}_f$ possède une asymptote verticale en $0$ à droite d'équation $x=0$.]]

• D'après **1) (a)**, $\lim\limits_{+\infty}f=0$.
Or, $0\in\R$.
Donc, [[$\mathcal{C}_f$ possède une asymptote horizontale en $+\infty$ d'équation $y=0$.]]`,
    },
    // Analyse, p. 6
    {
      id: 'asymptote-oblique',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Asymptote oblique à la courbe de $f$',
      motsCles: ['asymptote', 'limite', 'droite'],
      source: 'DS n° 1, questions 7) (a) et (b)',
      corps: String.raw`!! • Calculons, sous réserve d'existence, $\lim\limits_{x\to+\infty}(f_a(x)-ax)$.

Nous avons :
$$\begin{aligned}\forall x\in\R,\ f_a(x)-ax&=\ln\left(\frac{e^{ax}+e^{-ax}}{2a}\right)-ax\\&=\ln\left(\frac{e^{ax}+e^{-ax}}{2a}\right)-\ln\left(e^{ax}\right)\quad(1)\\&=\ln\left(\frac{e^{ax}+e^{-ax}}{2ae^{ax}}\right)\quad(2)\\&=\ln\left(\frac{1+e^{-2ax}}{2a}\right)\end{aligned}$$
$(1)$ : car $\exp:\R\to\R_+^*$ et $\ln:\R_+^*\to\R$ sont des bijections réciproques l'une de l'autre
$(2)$ : par propriété de $\ln$
Or, $a>0$.
Donc, $-2a<0$.
Donc, $\lim\limits_{x\to+\infty}(-2ax)=-\infty$.
Or, $\lim\limits_{x\to-\infty}e^x=0$.
Donc, par composition, puis somme, puis produit :
$$\lim_{x\to+\infty}\frac{1+e^{-2ax}}{2a}=\frac{1}{2a}$$
Or, comme $a>0$, $\dfrac{1}{2a}\in\R_+^*$.
De plus, $\ln$ est continue sur $\R_+^*$.
Donc, $\ln$ est continue en $\dfrac{1}{2a}$.
Donc, $\lim\limits_{1/(2a)}\ln=\ln\left(\dfrac{1}{2a}\right)$.
Ainsi, par composition,
$$\lim_{x\to+\infty}\ln\left(\frac{1+e^{-2ax}}{2a}\right)=\ln\left(\frac{1}{2a}\right)=-\ln(2a)$$
Donc, [[$\lim\limits_{x\to+\infty}(f_a(x)-ax)=-\ln(2a)$.]]

!! • Déduisons-en que $(C_a)$ possède une asymptote oblique au voisinage de $+\infty$ notée $(\Delta_a)$ dont on précisera une équation.

D'après 7) (a), $\lim\limits_{x\to+\infty}(f_a(x)-ax)=-\ln(2a)$.
Donc, par somme, $\lim\limits_{x\to+\infty}(f_a(x)-(ax-\ln(2a)))=0$.
Donc, par définition, [[la droite $(\Delta_a):y=ax-\ln(2a)$ est asymptote oblique $(C_a)$ au voisinage de $+\infty$.]]`,
    },

    // Analyse, p. 11 et page suivante. Par f_n corrigé (lecture : par f).
    {
      id: 'theoreme-bijection',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Théorème de la bijection',
      motsCles: ['bijection monotone', 'unique solution', 'équation', 'antécédent', 'strictement croissante'],
      source: 'DS n° 2, question 7) (a)',
      corps: String.raw`Soit $n\in\N^*$.
Nous savons que :

> • $f$ est strictement croissante sur $]-\infty,1[$ a fortiori sur $[0,1[$ d'après 5) (b) ;
• $f$ est continue sur $]-\infty,1[$, a fortiori sur $[0,1[$, d'après 3) ;
• $f(0)=1$ et $\lim\limits_{1^-}f=+\infty$, d'après 5) (c)

En vertu du théorème de la bijection, $f$ réalise une bijection de l'intervalle $[0,1[$ sur l'intervalle $f([0,1[)$ et $f([0,1[)=\left[f(0),\lim\limits_{1^-}f\right[=[1,+\infty[$.
Or, comme $n\in\N^*$, $n\in[1,+\infty[$.
Donc, $n$ possède un unique antécédent dans $[0,1[$ par $f$.
Ainsi, [[il existe un seul réel de $[0,1[$, noté $u_n$ tel que $f(u_n)=n$, et ce pour tout $n\in\N^*$]]`,
    },
    {
      id: 'bijection-reciproque-explicite',
      ajoute: '2026-12-13',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Montrer qu\'une fonction réalise une bijection et expliciter sa réciproque',
      motsCles: ['bijection', 'réciproque', 'théorème de la bijection', 'strictement croissante', 'résolution d\'équation', 'h^{-1}'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 9) (a)',
      corps: String.raw`!! 9) (a) Montrer que $x\mapsto1-\dfrac1{1+x}$ réalise une bijection strictement croissante de $\R_+$ sur $[0,1[$ de réciproque $y\mapsto\dfrac y{1-y}$.

9) (a) Montrons que $x\mapsto1-\dfrac1{1+x}$ réalise une bijection strictement croissante de $\R_+$ sur $[0,1[$ de réciproque $y\mapsto\dfrac y{1-y}$.
L'application $h:x\mapsto1-\dfrac1{1+x}$ est dérivable sur $\R_+$ comme combinaison linéaire de telles fonctions ($x\mapsto\dfrac1{1+x}$ est dérivable sur $\R_+$ en tant qu'inverse d'une telle fonction (fonction affine) ne s'annulant pas sur $\R_+$) et :
$$\begin{aligned}&\forall x\in\R_+,\\&h'(x)=0-\left(-\frac1{(1+x)^2}\right)=\frac1{(1+x)^2}\end{aligned}$$
Or, $\forall x\in\R_+,\ (1+x)^2>0$.
Donc,
$$\forall x\in\R_+,\ h'(x)>0$$
Donc, par théorème, $h$ est strictement croissante sur $\R_+$.
$h$ étant dérivable sur $\R_+$, $h$ est continue sur $\R_+$.
Enfin, $h(0)=1-\dfrac1{1+0}=0$ et, par somme, produit, passage à l'inverse, produit et somme : $\lim\limits_{+\infty}h=1$.
Ainsi, __d'après le théorème de la bijection__, $h$ réalise une bijection strictement croissante de l'intervalle $\R_+$ sur l'intervalle $h(\R_+)$ et
$$\begin{aligned}h(\R_+)&=\left[h(0),\lim_{+\infty}h\right[\\&=[0,1[\end{aligned}$$
Par ailleurs :
$$\begin{aligned}&\forall y\in[0,1[,\ \forall x\in\R_+,\\&1-\frac1{1+x}=y\Leftrightarrow1-y=\frac1{1+x}\\&\phantom{1-\frac1{1+x}=y}\underset{(1)}{\Leftrightarrow}\frac1{1-y}=1+x\\&\phantom{1-\frac1{1+x}=y}\Leftrightarrow x=\frac1{1-y}-1\\&\phantom{1-\frac1{1+x}=y}\Leftrightarrow x=\frac y{1-y}\end{aligned}$$
$(1)$ : $\forall y\in[0,1[,\ 1-y\neq0$

Ainsi, [[$x\mapsto1-\dfrac1{1+x}$ réalise une bijection strictement croissante de $\R_+$ sur $[0,1[$ de réciproque $y\mapsto\dfrac y{1-y}$.]]`,
    },

    // Analyse, p. 7 et page suivante
    {
      id: 'suite-arithmetico-geometrique',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: 'Terme général suite arithmético-géométrique',
      motsCles: ['point fixe', 'suite géométrique', 'raison'],
      corps: String.raw`!! $\odot$ Déterminons le terme général de $(V_n)_{n\in\N}$ définie par : $\begin{cases}\forall n\in\N,\ V_{n+1}=2V_n+1\\V_0=e^2\end{cases}$

• On a : ==$2\neq1$==
Donc $(V_n)_{n\in\N}$ est une suite __arithmético-géométrique__

• On a :
$$\forall x\in\R,\ x=2x+1\Longleftrightarrow x=\fluo{-1}$$

• Montrons que ==$(V_n-(-1))$==$_{n\in\N}$ est __géométrique__
On a :
$$\begin{aligned}\forall n\in\N,\ V_{n+1}-(-1)&=2V_n+1-(-1)\\&=2V_n+2\\&=2(V_n+1)\\&=2(V_n-(-1))\end{aligned}$$
Donc, $(V_n-(-1))_{n\in\N}$ est __géométrique de raison 2.__

• Donc, par théorème :
$$\begin{aligned}\forall n\in\N,\ V_n-(-1)&=(V_0-(-1))2^n\\&=(e^2+1)2^n\end{aligned}$$
Donc :
[[$\forall n\in\N,\ V_n=(e^2+1)2^n-1$]]`,
    },

    // Analyse, deux pages suivantes. V_{n+2} corrigé (lecture : U_{n+2}).
    {
      id: 'suite-recurrente-lineaire-ordre-2',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: "Terme général d'une suite récurrente linéaire d'ordre 2",
      motsCles: ['équation caractéristique', 'récurrence linéaire'],
      corps: String.raw`!! $\odot$ Déterminons le terme général de $(V_n)_{n\in\N}$ définie par : $\begin{cases}V_0=0\\V_1=\ln(2)\\\forall n\in\N,\ V_{n+2}=\dfrac{1}{2}V_{n+1}+\dfrac{1}{2}V_n\end{cases}$

• $(V_n)_{n\in\N}$ __vérifie__ une relation de récurrence linéaire d'ordre 2.

• Résolvons __l'équation caractéristique $(E)$__ associée à la relation de récurrence __vérifiée__ par $(V_n)_{n\in\N}$.

$(E)$ est l'équation du second degré :
$$E(x):x^2-\frac{1}{2}x-\frac{1}{2}=0\ \text{ d'inconnue }x\in\R.$$
__L'ensemble des solutions de $(E)$__, noté $\mathcal{S}(E)$ est donné par :
$$\mathcal{S}(E)=\left\{-\frac{1}{2};1\right\}$$
Donc, $(E)$ possède deux solutions réelles distinctes.
Donc, par théorème $\left(\fluo{\dfrac{1}{2}\neq0}\right)$, ==on dispose de== $(\lambda,\mu)\in\R^2$ tel que :
$$\forall n\in\N,\ V_n=\lambda\left(-\frac{1}{2}\right)^n+\mu1^n$$
Donc :
$$\forall n\in\N,\ V_n=\lambda\left(-\frac{1}{2}\right)^n+\mu\quad(*)$$
Donc, ==en particulier, « pour $n=0$ » et « pour $n=1$ »== :
$$\begin{cases}\mu=\dfrac{2}{3}\ln(2)\\[.6em]\lambda=-\dfrac{2}{3}\ln(2)\end{cases}$$
Donc, d'après $*$ :
[[$\forall n\in\N,\ V_n=\dfrac{2}{3}\ln(2)\left(1-\left(-\dfrac{1}{2}\right)^n\right)$]]`,
    },

    // Analyse, p. 9 et page suivante
    {
      id: 'squelette-recurrence',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: 'Squelette de la récurrence',
      motsCles: ['initialisation', 'hérédité', 'conclusion', 'raisonnement par récurrence'],
      corps: String.raw`• Notons, pour tout $n\in\N$, $P_n$ : « $U_n$ »
• Montrons que $P_n$ est vraie pour tout $n\in\N$ __en raisonnant par récurrence__

!! $\odot$ __Initialisation :__

Montrons $P_0$
$\vdots$
Donc $U_0$
==Donc $P_0$==

!! $\odot$ __Hérédité :__

==Soit $n\in\N$.==
Supposons $P_n$.
Montrons $P_{n+1}$.
$\vdots$
Donc $U_{n+1}$
==Donc $P_{n+1}$==

!! $\odot$ __Conclusion :__

__En vertu du principe de récurrence,__ $P_n$ est vraie pour tout $n\in\N$.

Donc, [[pour tout $n\in\N$, $U_n$.]]

{{⚠ utiliser des alinéas}}`,
    },

    // Analyse, p. 10
    {
      id: 'variations-suite-recurrente',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: "Méthode : Variations d'une suite du type $U_{n+1}=f(U_n)$",
      motsCles: ['monotonie', 'croissante', 'signe', 'suite récurrente'],
      corps: String.raw`!! $\odot$ __Méthode 1 :__

==$U_{n+1}-U_n$== avec : factorisation / tableau de signe / encadrement

!! $\odot$ __Méthode 2 :__

étude du signe de ==$h:x\mapsto f(x)-x$==

!! $\odot$ __Méthode 3 :__

Si $f$ est croissante sur un intervalle contenant tous les termes de $(U_n)_{n\in\N}$, on peut raisonner ==par récurrence==.`,
    },

    // Analyse, p. 12
    {
      id: 'nature-serie-numerique',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Séries',
      titre: "Déterminer la nature d'une série numérique",
      motsCles: ['divergence', 'sommes partielles', 'somme usuelle'],
      corps: String.raw`!! • Déterminons la nature de : $\sum\limits_{k\geqslant0}1$

On a :
$$\begin{aligned}\forall n\in\N,\ \sum_{k=0}^{n}1&\underset{(1)}{=}(n+1)1\\&=n+1\end{aligned}$$

$(1)$ : somme usuelle
Or, $\lim\limits_{n\to+\infty}(n+1)=+\infty$

Donc, $\lim\limits_{n\to+\infty}\sum\limits_{k=0}^{n}1$ existe certes, mais n'est pas finie.

Donc, [[$\sum\limits_{k\geqslant0}1$ diverge]]`,
    },

    // Analyse, p. 13 et page suivante
    {
      id: 'combinaison-lineaire-series-convergentes',
      domaine: 'analyse',
      chapitre: 'Séries',
      titre: 'Convergence d\'une combinaison linéaire de séries convergentes',
      motsCles: ['combinaison linéaire', 'linéarité', 'somme de séries', 'série géométrique', 'télescopage', 'scinder la somme', 'Proposition 3', 'Exemple 3'],
      source: 'Chapitre 5, Exemple 3',
      ajoute: '2026-11-15',
      corps: String.raw`!! **Exemple 3 :** Justifier que la série $\displaystyle\sum_{k\geqslant1}\left(\frac{3}{k(k+1)}-\frac{6}{4^k}\right)$ converge.

On a :
$$\forall k\in\N^*,\ \frac{3}{k(k+1)}-\frac{6}{4^k}=3\times\frac{1}{k(k+1)}+(-6)\times\frac{1}{4^k}$$
Or, d'après l'ex 1 (q2 et 3) les séries $\displaystyle\sum_{k\geqslant1}\frac{1}{k(k+1)}$ et $\displaystyle\sum_{k\geqslant1}\frac{1}{4^k}$ convergent.
Donc, les séries $\displaystyle\sum_{k\geqslant1}\frac{1}{k(k+1)}$ et $\displaystyle\sum_{k\geqslant1}\frac{1}{4^k}$ convergent.
Donc, par théorème (__combinaison linéaire de séries convergentes__) la série $\displaystyle\sum_{k\geqslant1}\left(3.\frac{1}{k(k+1)}+(-6)\times\frac{1}{4^k}\right)$ converge
$$\left(\text{et }\sum_{k=1}^{+\infty}\left(3.\frac{1}{k(k+1)}+(-6)\times\frac{1}{4^k}\right)=3\sum_{k=1}^{+\infty}\frac{1}{k(k+1)}+(-6)\sum_{k=1}^{+\infty}\frac{1}{4^k}\right)$$
Donc, [[la série $\displaystyle\sum_{k\geqslant1}\left(\frac{3}{k(k+1)}-\frac{6}{4^k}\right)$ converge]]

$\triangle$ « $\displaystyle\sum_{k\geqslant1}\left(\frac{3}{k(k+1)}-\frac{6}{4^k}\right)=\underbrace{3}_{\in\R}\underbrace{\sum_{k\geqslant1}\frac{1}{k(k+1)}}_{\in\text{ suite}}-\underbrace{6}_{\in\R}\underbrace{\sum_{k\geqslant1}\frac{1}{4^k}}_{\text{suite}}$ » {{FAUX}}`,
    },
    {
      id: 'series-geometriques-derivees',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Séries',
      titre: 'Séries géométriques/dérivées',
      motsCles: ['série géométrique', 'convergence', 'changement d\'indice', 'somme'],
      corps: String.raw`!! • Montrons que la série $\sum\limits_{k\geqslant1}\left(\dfrac{1}{4}\right)^{2k+1}$ converge.

On a :
$$\begin{aligned}\forall k\in\N^*,\ \left(\frac{1}{4}\right)^{2k+1}&=\dots\\&=\frac{1}{64}\times\left(\frac{1}{16}\right)^{k-1}\end{aligned}$$

On reconnaît le __terme général de la série géométrique de paramètre $\dfrac{1}{16}$__, à une constante multiplicative près $\left(\dfrac{1}{64}\right)$ et à un changement d'indice par translation près (« $i=k-1$ »)
Or, $\dfrac{1}{16}\in\,]-1;1[$
Donc, par théorème, $\sum\limits_{k\geqslant1}\dfrac{1}{64}\times\left(\dfrac{1}{16}\right)^{k-1}$ converge et :
$$\sum_{k=1}^{+\infty}\frac{1}{64}\times\left(\frac{1}{16}\right)^{k-1}=\frac{1}{60}$$

Donc, [[la série $\sum\limits_{k\geqslant1}\left(\dfrac{1}{4}\right)^{2k+1}$ converge et :
$$\sum_{k=1}^{+\infty}\left(\frac{1}{4}\right)^{2k+1}=\frac{1}{60}$$]]`,
    },

    // Analyse, p. 14
    {
      id: 'comparaison-series-termes-positifs',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Séries',
      titre: 'Formulation pour la comparaison des séries à termes positifs',
      motsCles: ['critère de comparaison', 'inégalité', 'négligeabilité', 'équivalence', 'convergence'],
      corps: String.raw`!! {{$\odot$ __Par inégalité :__}}

« Donc, d'après un critère de comparaison (par inégalité) dans le contexte des séries à termes positifs, la série $\sum\limits_{k\geqslant\dots}\dots$ converge »

!! {{$\odot$ __Par négligeabilité :__}}

« Donc, d'après un critère de comparaison (par négligeabilité), ... »

!! {{$\odot$ __Par équivalence :__}}

« Donc, d'après un critère de comparaison (par équivalence), ... »`,
    },

    // Corrigés des DS 1 et 2
    {
      id: 'base-libre-generatrice-dimension',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: 'Montrer qu\'une famille libre et génératrice est une base, puis donner la dimension',
      motsCles: ['base', 'libre', 'génératrice', 'dimension', 'cardinal'],
      source: 'DS n° 2, questions 7) (b) et (c)',
      corps: String.raw`Posons $\mathcal{B}=\left(\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix},\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix},\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\right)$.
Alors, d'après 7) (a), $\mathcal{B}$ est une famille génératrice de $E$.
Soit $(a,b,c)\in\R^3$.
On suppose que :
$$a\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}+b\begin{pmatrix}0&1&0\\0&1&0\\0&1&0\end{pmatrix}+c\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}=0_E$$
Ainsi :
$$\begin{pmatrix}a&0&0\\a&0&0\\a&0&0\end{pmatrix}+\begin{pmatrix}0&b&0\\0&b&0\\0&b&0\end{pmatrix}+\begin{pmatrix}0&0&c\\0&0&c\\0&0&c\end{pmatrix}=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$
Donc :
$$\begin{pmatrix}a&b&c\\a&b&c\\a&b&c\end{pmatrix}=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$
Donc, en particulier, $a=0$ et $b=0$ et $c=0$.
Ainsi, $\mathcal{B}$ est libre dans $E$.
Libre dans $E$ et génératrice de $E$, [[$\mathcal{B}$ est une base de $E$.]]

D'après 7) (b), la famille $\mathcal{B}$ (définie au niveau de la question 7) (b)) est une base de $E$.
De plus, $\mathcal{B}$ comporte 3 vecteurs.
Donc, [[$\dim(E)=3$.]]`,
    },
    {
      id: 'base-libre-cardinal',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: 'Montrer qu\'une famille est une base par sa liberté et son cardinal',
      motsCles: ['base', 'libre', 'cardinal', 'dimension', 'identification'],
      source: 'DS n° 2, question 8) (a)',
      corps: String.raw`Par hypothèse, $\mathcal{B}'=\left(\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix},\begin{pmatrix}2&2&0\\2&2&0\\2&2&0\end{pmatrix},\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}\right)$.
Ainsi, $\mathcal{B}'$ est une famille comportant 3 matrices carrées d'ordre 3 dont les trois lignes sont à chaque fois identiques.
Ainsi, $\mathcal{B}'$ est une famille comportant 3 vecteurs de $E$.
Soit $(a,b,c)\in\R^3$.
On suppose que :
$$a\begin{pmatrix}3&3&3\\3&3&3\\3&3&3\end{pmatrix}+b\begin{pmatrix}2&2&0\\2&2&0\\2&2&0\end{pmatrix}+c\begin{pmatrix}1&0&0\\1&0&0\\1&0&0\end{pmatrix}=0_E$$
Donc :
$$\begin{pmatrix}3a+2b+c&3a+2b&3a\\3a+2b+c&3a+2b&3a\\3a+2b+c&3a+2b&3a\end{pmatrix}=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$
Donc, par identification des coefficients deux à deux, nous avons en particulier : $3a+2b+c=0$ et $3a+2b=0$ et $3a=0$.
Ainsi, $2b+c=0$ et $2b=0$ et $3a=0$.
Donc, $c=0$ et $2b=0$ et $3a=0$.
Donc, $c=0$ et $b=0$ et $a=0$.
Ainsi, la famille $\mathcal{B}'$ est libre dans $E$.
De plus, $\mathcal{B}'$ comporte 3 vecteurs et, d'après 7) (c), $\dim(E)=3$.
Donc, par théorème, [[$\mathcal{B}'$ est une base de $E$.]]`,
    },
    {
      id: 'analyse-synthese',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Espaces vectoriels',
      titre: 'Déterminer un ensemble par analyse-synthèse',
      motsCles: ['analyse', 'synthèse', 'matrice triangulaire', 'raisonnement'],
      source: 'DS n° 2, question 9) (a)',
      corps: String.raw`Pour ce faire, raisonnons par Analyse-Synthèse.

!! • Analyse :

Soit $T$ une matrice triangulaire supérieure appartenant à $E$.
Alors, on dispose de 6 réels $a$, $b$, $c$, $d$, $e$ et $f$ tels que :
$$T=\begin{pmatrix}a&b&c\\0&d&e\\0&0&f\end{pmatrix}$$
Comme $T$ est un élément de $E$, les lignes de $T$ sont identiques.
Ainsi, nécessairement, $a=0$ et $b=d=0$ et $c=e=f$.
Ainsi :
$$T=\begin{pmatrix}0&0&c\\0&0&c\\0&0&c\end{pmatrix}$$

!! • Synthèse :

Soit $c\in\R$.
Posons $T=\begin{pmatrix}0&0&c\\0&0&c\\0&0&c\end{pmatrix}$.
Alors, $T$ est une matrice triangulaire supérieure (car $T$ est une matrice carrée dont tous les coefficients strictement sous-diagonaux sont nuls).
De plus, $T$ est une matrice carrée d'ordre 3 dont les 3 lignes sont identiques.
Ainsi, $T\in E$.

Ainsi, par analyse-synthèse, nous avons montré : [[$T_E=\left\{\begin{pmatrix}0&0&c\\0&0&c\\0&0&c\end{pmatrix},\ c\in\R\right\}$.]]`,
    },
    {
      id: 'matrice-inversible-noyau',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Matrices',
      titre: 'Montrer qu\'une matrice est inversible par l\'étude du système $AX=0$',
      motsCles: ['inversible', 'noyau', 'système', 'équivalences'],
      source: 'DS n° 1, question 7)',
      corps: String.raw`Nous avons :
$$A=\begin{pmatrix}0&1&0&0\\1&0&1&0\\0&1&0&1\\0&0&1&0\end{pmatrix}$$
Soit $X=\begin{pmatrix}x\\y\\z\\t\end{pmatrix}\in M_{4,1}(\R)$.
On a :
$$\begin{aligned}AX=0_{M_{4,1}(\R)}&\Longleftrightarrow\begin{pmatrix}0&1&0&0\\1&0&1&0\\0&1&0&1\\0&0&1&0\end{pmatrix}\begin{pmatrix}x\\y\\z\\t\end{pmatrix}=\begin{pmatrix}0\\0\\0\\0\end{pmatrix}\\&\Longleftrightarrow\begin{pmatrix}y\\x+z\\y+t\\z\end{pmatrix}=\begin{pmatrix}0\\0\\0\\0\end{pmatrix}\\&\Longleftrightarrow y=0\text{ et }x+z=0\text{ et }y+t=0\text{ et }z=0\\&\Longleftrightarrow y=0\text{ et }x+0=0\text{ et }0+t=0\text{ et }z=0\\&\Longleftrightarrow y=0\text{ et }x=0\text{ et }t=0\text{ et }z=0\\&\Longleftrightarrow(x,y,z,t)=(0,0,0,0)\\&\Longleftrightarrow X=0_{M_{4,1}(\R)}\end{aligned}$$
Donc, par théorème, [[$A$ est inversible.]]`,
    },
    {
      id: 'rang-definition-non-inversible',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Matrices',
      titre: 'Calculer un rang par la dimension du Vect des colonnes, puis conclure sur l\'inversibilité',
      motsCles: ['rang', 'vect', 'colonnes', 'non inversible', 'dimension'],
      source: 'DS n° 2, questions 2) (a) et (b)',
      corps: String.raw`On a :
$$\begin{aligned}\rg(M)&=\rg\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\\&=\dim\operatorname{vect}\left(\begin{pmatrix}0\\0\\0\end{pmatrix},\begin{pmatrix}0\\0\\0\end{pmatrix},\begin{pmatrix}1\\1\\1\end{pmatrix}\right)\quad(1)\\&=\dim\operatorname{vect}\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)\quad(2)\\&=1\quad(3)\end{aligned}$$
$(1)$ : par définition du rang d'une matrice
$(2)$ : par propriété de simplification de « vect »
$(3)$ : la famille $\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$ est libre dans $\operatorname{vect}\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$ en tant que famille réduite à un unique vecteur non nul : elle constitue donc une base (comportant 1 élément) de l'espace vectoriel qu'elle engendre qui est donc de dimension 1.
Ainsi, [[$\rg(M)=1$.]]

On a, d'après 1) $M\in M_3(\R)$.
De plus, d'après 2) (a), $\rg(M)=1$ et $1\neq3$.
Donc, $M\in M_3(\R)$ et $\rg(M)\neq3$. Donc, par théorème, [[$M$ n'est pas inversible.]]`,
    },
    {
      id: 'condition-necessaire-linearite',
      ajoute: '2026-11-14',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: String.raw`Condition nécessaire de linéarité : $f(0_E)=0_F$`,
      motsCles: ['méthode', 'linéarité', 'application linéaire', 'non linéaire', 'vecteur nul', 'f(0)=0', 'Remarque 13'],
      source: 'Cours, Remarque 13 (méthode, abrégée)',
      corps: String.raw`Tester l'égalité $f(0_E)=0_F$ :

• Si $f(0_E)\neq0_F$, alors on peut conclure que $f$ n'est pas linéaire de $E$ dans $F$ ;
• Si $f(0_E)=0_F$, alors on ne peut rien conclure quant à la linéarité de $f$.

$\Rightarrow$ : On retiendra que l'égalité $f(0_E)=0_F$ est une condition nécessaire de linéarité (pour $f:E\longrightarrow F$).`,
    },
    {
      id: 'linearite-avec-coefficients',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer qu\'une application est linéaire (avec coefficients)',
      motsCles: ['linéarité', 'application linéaire', 'coordonnées', 'R² dans R', 'bien définie', 'correctement définie', 'espace vectoriel de référence'],
      source: 'Question 3',
      ajoute: '2026-11-17',
      corps: String.raw`$\odot$ $\R^2$ et $\R$ sont deux ensembles que l'on sait naturellement munir d'une structure d'espace vectoriel (espace vectoriel de référence)

$\odot$ Pour tout $(x,y)\in\R^2$, $x+y$ est un élément de $\R$ correctement défini.
Donc, pour tout $(x,y)\in\R^2$, $f((x,y))$ est un élément de $\R$ correctement définie. Donc $f$ est une application de $\R^2$ dans $\R$ correctement définie.

$\odot$ Soit $(\lambda,\mu)\in\R^2$
Soit $(X,Y)\in\left(\R^2\right)^2$
Alors, on dispose de $(x_1,x_2,y_1,y_2)\in\R^4$ tel que :
$$\begin{cases}X=(x_1,x_2)\\Y=(y_1,y_2)\end{cases}$$
De plus,
$$\begin{aligned}f(\lambda X+\mu Y)&=f(\lambda.(x_1,x_2)+\mu.(y_1,y_2))\\&=f((\lambda x_1,\lambda x_2)+(\mu y_1,\mu y_2))\\&=f((\lambda x_1+\mu y_1),(\lambda x_2+\mu y_2))\\&\underset{(1)}{=}(\lambda x_1+\mu y_1)+(\lambda x_2+\mu y_2)\\&\underset{(2)}{=}\lambda x_1+\lambda x_2+\mu y_1+\mu y_2\\&=\lambda(x_1+x_2)+\mu(y_1+y_2)\\&\underset{(1)}{=}\lambda f((x_1,x_2))+\mu f((y_1,y_2))\\&=\lambda f(X)+\mu f(Y)\end{aligned}$$
$(1)$ : par définition de $f$
$(2)$ : par associativité et commutativité de $+$ (dans $(\R,+,.)$)

Donc, $f(\lambda X+\mu Y)=\lambda f(X)+\mu f(Y)$ et ce pour $\forall(\lambda,\mu)\in\R^2$ et pour $\forall(X,Y)\in\left(\R^2\right)^2$
Donc, [[$f$ est une application linéaire de l'espace vectoriel $\R^2$ dans l'espace vectoriel $\R$.]]`,
    },
    {
      id: 'linearite-sans-coefficients',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer qu\'une application est linéaire (sans coefficients)',
      motsCles: ['linéarité', 'application linéaire', 'endomorphisme', 'matrices', 'AM − MA', 'produit matriciel', 'distributivité', 'correctement définie', 'espace vectoriel de référence'],
      source: 'Question 6',
      ajoute: '2026-11-17',
      corps: String.raw`$\odot$ $\mathcal{M}_2(\R)$ est un ensemble que l'on sait naturellement munir d'une structure d'espace vectoriel (espace vectoriel de référence)

$\odot$ Soit $M\in\mathcal{M}_2(\R)$
Par hypothèse, $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$
Donc, $A\in\mathcal{M}_2(\R)$
Ainsi, $(A,M)\in\left(\mathcal{M}_2(\R)\right)^2$
Donc, par définition d'un produit matriciel $AM$ et $MA$ sont deux élément de $\mathcal{M}_2(\R)$ correctement définies.
Donc, $AM-MA$ est un élément de $\mathcal{M}_2(\R)$ correctement définies.
Donc, $f(M)$ est un élément de $\mathcal{M}_2(\R)$ correctement définie et ce pour $\forall M\in\mathcal{M}_2(\R)$
Donc, $f$ est une application de $\mathcal{M}_2(\R)$ correctement définie.

$\odot$ Soit $(\lambda,\mu)\in\R^2$
Soit $(M,N)\in\left(\mathcal{M}_2(\R)\right)^2$
Alors,
$$\begin{aligned}f(\lambda M+\mu N)&\underset{(1)}{=}A(\lambda M+\mu N)-(\lambda M+\mu N)A\\&\underset{(2)}{=}A(\lambda M)+A(\mu N)-((\lambda M)A+(\mu N)A)&&\triangle\text{ au parenthèse}\\&=A(\lambda M)+A(\mu N)-(\lambda M)A-(\mu N)A\\&\underset{(3)}{=}\lambda(AM)+\mu(AN)-\lambda(MA)-\mu(NA)\\&=\lambda(AM-MA)+\mu(AN-NA)\\&\underset{(1)}{=}\lambda f(M)+\mu f(N)\end{aligned}$$
$(1)$ : par définition de $f$
$(2)$ : par distributivité (à droite et à gauche) du produit matricielle sur l'addition matricielle
$(3)$ : par propriété du produit matriciel ($\triangle$ pas de linéarité, la prop n'a pas de nom)

Donc, $f(\lambda M+\mu N)=\lambda f(M)+\mu f(N)$ et ce pour $\forall(\lambda,\mu)\in\R^2$ et pour $\forall(M,N)\in\left(\mathcal{M}_2(\R)\right)^2$
Donc, [[$f$ est une application linéaire de l'espace vectoriel $\mathcal{M}_2(\R)$ dans lui-même.]]`,
    },
    {
      id: 'linearite-valeurs-dans-r2x',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: String.raw`Montrer qu'une application est linéaire (à valeurs dans $\R_2[X]$)`,
      motsCles: ['linéarité', 'application linéaire', 'endomorphisme', 'polynômes', 'R2[X]', 'XP\' − 2P', 'dérivation', 'stabilité', 'correctement définie', 'espace vectoriel de référence'],
      source: 'Question 7',
      ajoute: '2026-11-17',
      corps: String.raw`$\odot$ $\R_2[X]$ est un ensemble que l'on sait naturellement munir d'un espace vectoriel (espace vectoriel de référence)

$\odot$ Soit $P\in\R_2[X]$
Alors, on dispose de $(a,b,c)\in\R^3$ tel que :
$$P=aX^2+bX+c$$
Alors,
$$\begin{aligned}XP'-2P&=X(aX^2+bX+c)'-2(aX^2+bX+c)\\&=X(2aX+b)-2aX^2-2bX-2c\\&=2aX^2+bX-2aX^2-2bX-2c\\&=-bX-2c\\&=0X^2-bX-2c\end{aligned}$$
Or, $0X^2-bX-2c\in\R_2[X]$ $\quad((0,-b,-2c)\in\R^3)$
Ainsi, $XP'-2P\in\R_2[X]$
Donc, $f(P)$ est un élément de $\R_2[X]$ correctement défini, et ce pour tout $P\in\R_2[X]$
Donc, $f$ est une application de $\R_2[X]$ dans lui-même correctement définie.

$\odot$ Soit $(\lambda,\mu)\in\R^2$
Soit $(P,Q)\in\left(\R_2[X]\right)^2$
Alors,
$$\begin{aligned}f(\lambda P+\mu Q)&=X(\lambda P+\mu Q)'-2(\lambda P+\mu Q)\\&\underset{(1)}{=}X(\lambda P'+\mu Q')-2(\lambda P+\mu Q)\\&=X(\lambda P')+X(\mu Q')-2(\lambda P)-2(\mu Q)\\&=\lambda XP'-\lambda2P+\mu XQ'-\mu2Q\\&=\lambda(XP'-2P)+\mu(XQ'-2Q)\\&=\lambda f(P)+\mu f(Q)\end{aligned}$$
$(1)$ : par linéarité de la dérivation dans $\R[X]$

Donc, $f(\lambda P+\mu Q)=\lambda f(P)+\mu f(Q)$ et ce pour $\forall(\lambda,\mu)\in\R^2$ et pour $\forall(P,Q)\in\left(\R_2[X]\right)^2$
Donc, [[$f$ est une application linéaire de l'espace vectoriel $\R_2[X]$ dans lui-même.]]`,
    },
    {
      id: 'linearite-ecriture-matricielle',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: String.raw`Montrer qu'une application est linéaire : $f(X)=AX$`,
      motsCles: ['linéarité', 'application linéaire', 'endomorphisme', 'écriture matricielle', 'f(X) = AX', 'M2,1(R)', 'matrice colonne', 'distributivité du produit matriciel', 'Exemple 7'],
      source: 'Chapitre 7, Exemple 7',
      ajoute: '2026-11-18',
      corps: String.raw`$\left.\begin{array}{l}\odot\\[1.2em]\odot\end{array}\right\}$ (c.f exemple 5)5))

$\odot$ Posons $A=\begin{pmatrix}1&-3\\0&2\end{pmatrix}$

Soit $X\in\mathcal{M}_{2,1}(\R)$.
Alors, on dispose de $(x,y)\in\R^2$ tel que $X=\begin{pmatrix}x\\y\end{pmatrix}$
De plus :
$$\begin{aligned}AX&=\begin{pmatrix}1&-3\\0&2\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}\\&=\begin{pmatrix}x-3y\\2y\end{pmatrix}\\&\underset{(1)}{=}f\left(\begin{pmatrix}x\\y\end{pmatrix}\right)\\&=f(X)\end{aligned}$$
$(1)$ : par définition de $f$.
Ainsi :
$$\forall X\in\mathcal{M}_{2,1}(\R),\ f(X)=AX\quad(\ast)$$
Soit $(\lambda,\mu)\in\R^2$.
Soit $(X,Y)\in\left(\mathcal{M}_{2,1}(\R)\right)^2$
Alors :
$$\begin{aligned}f(\lambda X+\mu Y)&\underset{(1)}{=}A(\lambda X+\mu Y)\\&\underset{(2)}{=}A(\lambda X)+A(\mu Y)\\&\underset{(3)}{=}\lambda(AX)+\mu(AY)\\&\underset{(1)}{=}\lambda f(X)+\mu f(Y)\end{aligned}$$
$(1)$ : D'après $(\ast)$
$(2)$ : Par distributivité du produit matriciel sur l'addition matricielle
$(3)$ : Par propriété du produit matriciel

Ainsi, $f(\lambda X+\mu Y)=\lambda f(X)+\mu f(Y)$, et ce pour tout $(X,Y)\in\left(\mathcal{M}_{2,1}(\R)\right)^2$ et pour tout $(\lambda,\mu)\in\R^2$.

Donc, [[$f$ est une application linéaire de l'espace vectoriel $\mathcal{M}_{2,1}(\R)$ dans lui-même.]]`,
    },
    {
      id: 'non-linearite-image-du-nul',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: String.raw`Montrer qu'une application n'est pas linéaire : $f(0_E)\neq0_F$`,
      motsCles: ['non linéaire', 'linéarité', 'vecteur nul', 'f(0)≠0', 'condition nécessaire', 'Exemples 6'],
      source: 'Chapitre 7, Exemples 6, 1)',
      ajoute: '2026-11-17',
      corps: String.raw`$\odot$ $\R^2$ et $\R$ sont deux ensembles que l'on sait naturellement munir d'une structure d'espace vectoriel (espaces vectoriels de référence)

$\odot$ Pour tout $(x,y)\in\R^2$, $x+y+1\in\R$.
Donc, pour tout $(x,y)\in\R^2$, $f((x,y))$ est un réel bien défini.

Donc, $f$ est une application de $\R^2$ dans $\R$ bien définie.

$\odot$
$$\begin{aligned}f(0_{\R^2})&=f((0,0))\\&=0+0+1\\&=1\end{aligned}$$
Or, $1\neq0_\R$
Donc, $f(0_{\R^2})\neq0_\R$
Donc, par théorème, [[$f$ est une application de l'espace vectoriel $\R^2$ dans l'espace vectoriel $\R$ non linéaire.]]`,
    },
    {
      id: 'non-linearite-contre-exemple-oppose',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: String.raw`Montrer qu'une application n'est pas linéaire : $f(-X)\neq-f(X)$`,
      motsCles: ['non linéaire', 'linéarité', 'contre-exemple', 'opposé', 'f(−x)≠−f(x)', 'Exemples 6'],
      source: 'Chapitre 7, Exemples 6, 2)',
      ajoute: '2026-11-17',
      corps: String.raw`$\odot$ $\R^2$ est un ensemble que l'on sait naturellement munir d'une structure d'espace vectoriel (espace vectoriel de référence).

$\odot$ Pour tout $(x,y)\in\R^2$, $xy$ et $x+y$ sont deux réels bien définis.
Donc, pour tout $(x,y)\in\R^2$ $(xy,x+y)$ est un élément de $\R^2$.
Donc, pour tout $(x,y)\in\R^2$, $f((x,y))$ est un élément de $\R^2$ bien défini

$\odot$ Posons $X=(1,1)$
Alors, $X\in\R^2$ et :

> $\triangleright$ d'une part,
$$\begin{aligned}f(-X)&=f(-(1,1))\\&=f((-1).(1,1))\\&=f((-1,-1))\\&=((-1)\times(-1),(-1)+(-1))\\&=(1,-2)\end{aligned}$$

> $\triangleright$ d'autre part,
$$\begin{aligned}-f(X)&=-f((1,1))\\&=-(1\times1,1+1)\\&=-(1,2)\\&=(-1,-2)\end{aligned}$$

Or, $1\neq-1$
Donc, $(1,-2)\neq(-1,-2)$
Donc, $f(-X)\neq-f(X)$ et $X\in\R^2$
Donc : $\exists X\in\R^2,\ f(-X)\neq-f(X)$
Donc, par théorème, [[$f$ est une application de l'espace vectoriel $\R^2$ dans lui-même non linéaire.]]`,
    },
    {
      id: 'noyau-resolution-systeme',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer le noyau d\'une application linéaire (résolution d\'un système)',
      motsCles: ['noyau', 'Ker', 'Ker(f)', 'système', 'Vect', 'R4', 'R3', 'Question 4'],
      source: 'Question 4',
      ajoute: '2026-11-18',
      corps: String.raw`4) D'après exemple 5, $f\in\mathcal{L}(\R^4,\R^3)$
Donc, $\operatorname{Ker}(f)=\left\{(x,y,z,t)\in\R^4\ \middle|\ f(x,y,z,t)=0_{\R^3}\right\}$

Soit $X=(x,y,z,t)\in\R^4$.
$$\begin{aligned}\text{Alors, }X\in\operatorname{Ker}(f)&\Longleftrightarrow f(X)=0_{\R^3}\\&\Longleftrightarrow f(x,y,z,t)=(0,0,0)\\&\Longleftrightarrow(x+y,y+z,z+t)=(0,0,0)\\&\Longleftrightarrow\begin{cases}x+y=0\\y+z=0\\z+t=0\end{cases}\\&\Longleftrightarrow\begin{cases}x+y=0\\y+z=0\\z=-t\end{cases}\\&\Longleftrightarrow\begin{cases}x+y=0\\y+(-t)=0\\z=-t\end{cases}\\&\Longleftrightarrow\begin{cases}x+y=0\\y=t\\z=-t\end{cases}\\&\Longleftrightarrow\begin{cases}x+t=0\\y=t\\z=-t\end{cases}\\&\Longleftrightarrow\begin{cases}x=-t\\y=t\\z=-t\end{cases}\\&\Longleftrightarrow X=(-t,t,-t,t)\\&\Longleftrightarrow X=t(-1,1,-1,1)\end{aligned}$$

Donc, [[$\operatorname{Ker}(f)=\Vect((-1,1,-1,1))$]]`,
    },
    {
      id: 'noyau-identification-coefficients',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer le noyau d\'une application linéaire (identification des coefficients)',
      motsCles: ['noyau', 'Ker', 'Ker(f)', 'polynômes', 'R2[X]', 'identification des coefficients', 'Vect', 'Question 7'],
      source: 'Question 7',
      ajoute: '2026-11-18',
      corps: String.raw`7) D'après exemple 5, $f\in\mathcal{L}(\R_2[X])$
Donc,
$$\operatorname{Ker}(f)=\left\{P\in\R_2[X]\ \middle|\ f(P)=0_{\R_2[X]}\right\}$$

Soit $P=aX^2+bX+c\in\R_2[X]$
Alors,
$$\begin{aligned}P\in\operatorname{Ker}(f)&\Longleftrightarrow f(P)=0_{\R_2[X]}\\&\underset{(1)}{\Longleftrightarrow}-bX+(-2)c=0\\&\Longleftrightarrow(-b)X+(-2c)=0X+0\\&\underset{(2)}{\Longleftrightarrow}\begin{cases}-b=0\\-2c=0\end{cases}\\&\Longleftrightarrow\begin{cases}b=0&\text{car }-1\neq0\\c=0&\text{car }-2\neq0\end{cases}\\&\Longleftrightarrow P=aX^2+0X+0\\&\Longleftrightarrow P=aX^2\end{aligned}$$
$(1)$ : d'après exemple 5
$(2)$ : __par identification deux à deux des coefficients__

Donc, [[$\operatorname{Ker}(f)=\Vect(X^2)$]]`,
    },
    {
      id: 'montrer-endomorphisme',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer qu\'une application est un endomorphisme',
      motsCles: ['endomorphisme', 'linéarité', 'application linéaire', 'bien définie'],
      source: 'DS n° 1, question 8) (a)',
      corps: String.raw`• l'ensemble $\R^4$ peut naturellement être muni d'une structure d'espace vectoriel réel (espace vectoriel de référence).

• Pour tout $(x,y,z,t)\in\R^4$, $y$, $x+z$, $y+t$ et $z$ sont quatre réels bien définis.
Donc, pour tout $(x,y,z,t)\in\R^4$, $(y,x+z,y+t,z)$ est un élément de $\R^4$ bien défini.
Donc, pour tout $(x,y,z,t)\in\R^4$, $f(x,y,z,t)$ est un élément de $\R^4$ bien défini.
Donc, $f$ est une application de l'ensemble $\R^4$ dans lui-même bien définie.

• Soit $(\lambda,\mu)\in\R^2$.
Soit $(X_1,X_2)\in\left(\R^4\right)^2$.
Alors, on dispose de $(x_1,y_1,z_1,t_1,x_2,y_2,z_2,t_2)\in\R^8$ tel que :
$$X_1=(x_1,y_1,z_1,t_1)\ \text{ et }\ X_2=(x_2,y_2,z_2,t_2)$$
Nous avons :
$$\begin{aligned}f(\lambda.X_1+\mu.X_2)&=f(\lambda.(x_1,y_1,z_1,t_1)+\mu.(x_2,y_2,z_2,t_2))\\&=f((\lambda x_1,\lambda y_1,\lambda z_1,\lambda t_1)+(\mu x_2,\mu y_2,\mu z_2,\mu t_2))\\&=f((\lambda x_1+\mu x_2,\lambda y_1+\mu y_2,\lambda z_1+\mu z_2,\lambda t_1+\mu t_2))\\&=(\lambda y_1+\mu y_2,(\lambda x_1+\mu x_2)+(\lambda z_1+\mu z_2),(\lambda y_1+\mu y_2)+(\lambda t_1+\mu t_2),\lambda z_1+\mu z_2)\\&=(\lambda y_1+\mu y_2,\lambda(x_1+z_1)+\mu(x_2+z_2),\lambda(y_1+t_1)+\mu(y_2+t_2),\lambda z_1+\mu z_2)\\&=(\lambda y_1,\lambda(x_1+z_1),\lambda(y_1+t_1),\lambda z_1)+(\mu y_2,\mu(x_2+z_2),\mu(y_2+t_2),\mu z_2)\\&=\lambda.(y_1,x_1+z_1,y_1+t_1,z_1)+\mu.(y_2,x_2+z_2,y_2+t_2,z_2)\\&=\lambda.f((x_1,y_1,z_1,t_1))+\mu.f((x_2,y_2,z_2,t_2))\\&=\lambda.f(X_1)+\mu.f(X_2)\end{aligned}$$
Ainsi, en vertu des trois points précédents, $f$ est une application linéaire de l'espace vectoriel de référence $\R^4$ dans lui-même.
Donc, [[$f$ est un endomorphisme de l'espace vectoriel de référence $\R^4$.]]`,
    },
    {
      id: 'endomorphisme-canoniquement-associe',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Former la matrice d\'un endomorphisme dans la base canonique',
      motsCles: ['matrice', 'endomorphisme', 'base canonique', 'canoniquement associé'],
      source: 'DS n° 1, question 8) (b)',
      corps: String.raw`Notons $\mathcal{B}$ la base canonique de l'espace vectoriel de référence $\R^4$.
Alors, $\mathcal{B}=(e_i)_{i\in\llbracket1,4\rrbracket}$ où l'on a posé :
$$e_1=(1,0,0,0)\ \text{ et }\ e_2=(0,1,0,0)\ \text{ et }\ e_3=(0,0,1,0)\ \text{ et }\ e_4=(0,0,0,1).$$
D'après 8) (a), $f$ est un endomorphisme de $\R^4$.
Formons $\operatorname{Mat}_{\mathcal{B}}(f)$.
Nous avons :

• $f(1,0,0,0)=(0,1+0,0+0,0)=(0,1,0,0)=0.(1,0,0,0)+1.(0,1,0,0)+0.(0,0,1,0)+0.(0,0,0,1)$

• $f(0,1,0,0)=(1,0+0,1+0,0)=(1,0,1,0)=1.(1,0,0,0)+0.(0,1,0,0)+1.(0,0,1,0)+0.(0,0,0,1)$

• $f(0,0,1,0)=(0,0+1,0+0,1)=(0,1,0,1)=0.(1,0,0,0)+1.(0,1,0,0)+0.(0,0,1,0)+1.(0,0,0,1)$

• $f(0,0,0,1)=(0,0+0,0+1,0)=(0,0,1,0)=0.(1,0,0,0)+0.(0,1,0,0)+1.(0,0,1,0)+0.(0,0,0,1)$

Ainsi :
$$\operatorname{Mat}_{\mathcal{B}}(f)=\begin{pmatrix}0&1&0&0\\1&0&1&0\\0&1&0&1\\0&0&1&0\end{pmatrix}$$
Donc :
$$\operatorname{Mat}_{\mathcal{B}}(f)=A$$
De plus, $\mathcal{B}$ est la base canonique de $\R^4$.
Ainsi, $A$ est la matrice de l'endomorphisme $f$ de $\R^4$, dans la base canonique de $\R^4$.
Donc, [[$f$ est l'endomorphisme de $\R^4$ canoniquement associé à la matrice $A$.]]`,
    },
    {
      id: 'matrice-base-canonique',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer la matrice d\'une application linéaire dans la base canonique',
      motsCles: ['matrice', 'base canonique', 'endomorphisme', 'Mat', 'coordonnées', 'AM-MA', 'M_2(R)'],
      source: 'Exemples 18, 1) (a)',
      corps: String.raw`!! **Exemples 18 :** 1) On considère l'endomorphisme de $M_2(\R)$ $\begin{aligned}f:M_2(\R)&\longrightarrow M_2(\R)\\M&\longmapsto AM-MA\end{aligned}$ où $A=\begin{pmatrix}1&2\\0&3\end{pmatrix}$.
(a) Déterminer la matrice de $f$ dans la base canonique $\mathcal{B}_c$ de $M_2(\R)$.

1a) On note $\mathcal{B}_c$ la base canonique de $M_2(\R)$.
Alors :
$$\begin{aligned}\mathcal{B}_c=\Biggl(&\begin{pmatrix}1&0\\0&0\end{pmatrix},\begin{pmatrix}0&1\\0&0\end{pmatrix},\\&\begin{pmatrix}0&0\\1&0\end{pmatrix},\begin{pmatrix}0&0\\0&1\end{pmatrix}\Biggr)\end{aligned}$$
D'après exemple 5, $\begin{aligned}f:M_2(\R)&\longrightarrow M_2(\R)\\M&\longmapsto AM-MA\end{aligned}$ est un endomorphisme de $M_2(\R)$.
Explicitons $\operatorname{Mat}_{\mathcal{B}_c}(f)$.

On a :

• $f\left(\begin{pmatrix}1&0\\0&0\end{pmatrix}\right)=A\begin{pmatrix}1&0\\0&0\end{pmatrix}-\begin{pmatrix}1&0\\0&0\end{pmatrix}A$
$$\begin{aligned}&=(\dots)\\&=\begin{pmatrix}0&-2\\0&0\end{pmatrix}\\&=\underline{0}\begin{pmatrix}1&0\\0&0\end{pmatrix}\underline{-2}\begin{pmatrix}0&1\\0&0\end{pmatrix}\\&\quad+\underline{0}\begin{pmatrix}0&0\\1&0\end{pmatrix}+\underline{0}\begin{pmatrix}0&0\\0&1\end{pmatrix}\end{aligned}$$

• $f\left(\begin{pmatrix}0&1\\0&0\end{pmatrix}\right)=(\dots)$
$$\begin{aligned}&=0\begin{pmatrix}1&0\\0&0\end{pmatrix}-2\begin{pmatrix}0&1\\0&0\end{pmatrix}\\&\quad+0\begin{pmatrix}0&0\\1&0\end{pmatrix}+0\begin{pmatrix}0&0\\0&1\end{pmatrix}\end{aligned}$$

• $f\left(\begin{pmatrix}0&0\\1&0\end{pmatrix}\right)=(\dots)$
$$\begin{aligned}&=2\begin{pmatrix}1&0\\0&0\end{pmatrix}+0\begin{pmatrix}0&1\\0&0\end{pmatrix}\\&\quad+2\begin{pmatrix}0&0\\1&0\end{pmatrix}-2\begin{pmatrix}0&0\\0&1\end{pmatrix}\end{aligned}$$

• $f\left(\begin{pmatrix}0&0\\0&1\end{pmatrix}\right)=(\dots)$
$$\begin{aligned}&=0\begin{pmatrix}1&0\\0&0\end{pmatrix}+2\begin{pmatrix}0&1\\0&0\end{pmatrix}\\&\quad+0\begin{pmatrix}0&0\\1&0\end{pmatrix}+0\begin{pmatrix}0&0\\0&1\end{pmatrix}\end{aligned}$$

Donc, [[$\operatorname{Mat}_{\mathcal{B}_c}(f)=\begin{pmatrix}\underline{0}&0&2&0\\\underline{-2}&-2&0&2\\\underline{0}&0&2&0\\\underline{0}&0&-2&0\end{pmatrix}$]]`,
    },
    {
      id: 'matrice-base-quelconque',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer la matrice d\'une application linéaire dans une base quelconque',
      motsCles: ['matrice', 'base', 'endomorphisme', 'Mat', 'coordonnées', 'R_2[X]', 'polynômes', 'XP\'-2P'],
      source: 'Exemples 18, 2) (c)',
      corps: String.raw`!! **Exemples 18 :** 2) On considère l'endomorphisme de $\R_2[X]$ $\begin{aligned}f:\R_2[X]&\longrightarrow\R_2[X]\\P&\longmapsto XP'-2P\end{aligned}$.
(c) Après avoir montré que la famille $\mathcal{B}=\left(X^2,X(X-1),(X-1)^2\right)$ est une base de $\R_2[X]$, déterminer la matrice de $f$ dans la base $\mathcal{B}$.

c) Posons $\mathcal{B}=\left(X^2,X(X-1),(X-1)^2\right)$ $\rightarrow$ montrer que c'est une base de $\R_2[X]$.
De plus, $f\in\mathcal{L}(\R_2[X])$.
Explicitons $\operatorname{Mat}_{\mathcal{B}}(f)$
On a :

• $f(X^2)=X\times(X^2)'-2X^2$
$$\begin{aligned}&=0_{\R_2[X]}\\&=\underline{0}(X^2)+\underline{0}((X(X-1)))\\&\quad+\underline{0}(X-1)^2\end{aligned}$$

• $f(X(X-1))=f(X^2-X)$
$$\begin{aligned}&\underset{(1)}{=}f(X^2)-f(X)\\&\underset{(2)}{=}0_{\R_2[X]}-(-X)\\&=X\\&=X^2-X(X-1)\\&=1X^2+(-1)X(X-1)\\&\quad+0(X-1)^2\end{aligned}$$
$(1)$ : linéarité de $f$
$(2)$ : D'après des calculs effectués en 2)a).

• $f((X-1)^2)$
$$\begin{aligned}&\underset{(1)}{=}f(X^2-2X+X^0)\\&\underset{(2)}{=}f(X^2)-2f(X)+f(X^0)\\&\underset{(3)}{=}0_{\R_2[X]}-2(-X)-2X^0\\&=2X-2X^0\end{aligned}$$
$(1)$ : D'après une identité remarquable (valable dans $\R[X]$)
$(2)$ : Par linéarité de $f$
$(3)$ : D'après des calculs effectués en 2)a).

Pour déterminer les coordonnées de $2X-2X^0$ dans la base $\mathcal{B}$ de $\R_2[X]$, il suffit de résoudre l'équation $2X-2X^0=aX^2+bX(X-1)+c(X-1)^2$ d'inconnue $(a,b,c)\in\R^3$.

On en déduit :
$$\begin{aligned}f((X-1)^2)=\ &0X^2+2X(X-1)\\&+(-2)(X-1)^2\end{aligned}$$
Ainsi, [[$\operatorname{Mat}_{\mathcal{B}}(f)=\begin{pmatrix}0&1&0\\0&-1&2\\0&0&-2\end{pmatrix}$ où $\mathcal{B}=\left(X^2,X(X-1),(X-1)^2\right)$]]`,
    },
    {
      id: 'endomorphisme-defini-par-matrice',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer qu\'un endomorphisme défini par sa matrice dans la base canonique est bien défini',
      motsCles: ['bien défini', 'correctement défini', 'non ambiguë', 'isomorphisme de représentation', 'matrice', 'base canonique', 'antécédent', 'Mat'],
      source: 'Exercice 7, question 1) (a)',
      corps: String.raw`!! **Exercice 7 :** On considère la matrice $A=\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}$.
1) On considère $f$ l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}_r$ de $\R^3$.
(a) Justifier $f$ est correctement défini, de manière non ambigüe.

1)a) Par théorème, __$\R^3$__ est de dimension 3
De plus, $\mathcal{B}_c$ est la base canonique de $\R^3$.
Donc, $\mathcal{B}_c$ est une base de __$\R^3$__.
Donc, par théorème (« deuxième isomorphisme de représentation »),
$$\begin{aligned}\Phi:\mathcal{L}(\R^3)&\longrightarrow M_3(\R)\\h&\longmapsto\operatorname{Mat}_{\mathcal{B}_c}(h)\end{aligned}$$
est un isomorphisme $\mathcal{L}(\R^3)\longrightarrow M_3(\R)$
Donc, en particulier, $\Phi:h\longmapsto\operatorname{Mat}_{\mathcal{B}_c}(h)$ est bijective.
Donc, pour tout $M\in M_3(\R)$, $M$ possède un unique antécédent par $\Phi$ dans $\mathcal{L}(\R^3)$
Or, d'après l'énoncé, $A\in M_3(\R)$.
Donc, en particulier, $A$ possède un unique antécédent par $\Phi$ dans $\mathcal{L}(\R^3)$
Donc, il existe un unique endomorphisme de $\R^3$ dont la matrice dans la base canonique $\mathcal{B}_c$ de $\R^3$ est $A$.

Or, d'après l'énoncé, « $f$ est l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}_c$ de $\R^3$ ».
Donc, [[$f$ est correctement défini de manière non ambigüe]]`,
    },
    {
      id: 'image-vecteur-par-matrice',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Calculer l\'image d\'un vecteur à l\'aide de la matrice dans la base canonique',
      motsCles: ['image d\'un vecteur', 'Mat', 'matrice', 'base canonique', 'produit matriciel', 'injectivité de Mat', 'coordonnées'],
      source: 'Exercice 7, question 1) (b)',
      corps: String.raw`!! **Exercice 7 :** On considère la matrice $A=\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}$.
1) On considère $f$ l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}_r$ de $\R^3$.
(b) Calculer $f((1,2,3))$.

b) Calculons $f(1,2,3)$
On a : $\begin{cases}f\in\mathcal{L}(\R^3)\\(1,2,3)\in\R^3\\\mathcal{B}_c\text{ est une base de }\R^3\end{cases}$
Donc, $\operatorname{Mat}_{\mathcal{B}_c}(f(1,2,3))$ existe et :
$$\begin{aligned}&\operatorname{Mat}_{\mathcal{B}_c}(f(1,2,3))\\&\underset{(1)}{=}\operatorname{Mat}_{\mathcal{B}_c}(f)\operatorname{Mat}_{\mathcal{B}_c}(1,2,3)\\&\underset{(2)}{=}A\operatorname{Mat}_{\mathcal{B}_c}(1,2,3)\\&\underset{(3)}{=}A\begin{pmatrix}1\\2\\3\end{pmatrix}\\&\underset{(4)}{=}\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}\begin{pmatrix}1\\2\\3\end{pmatrix}\\&=\begin{pmatrix}13\\6\\7\end{pmatrix}\\&\underset{(3)}{=}\operatorname{Mat}_{\mathcal{B}_c}((13,6,7))\end{aligned}$$
$(1)$ : Par propriété de $\operatorname{Mat}_{\mathcal{B}_c}$
$(2)$ : Par définition de $f$, $\operatorname{Mat}_{\mathcal{B}_c}(f)=A$
$(3)$ : Car $\mathcal{B}_c$ est la base canonique de $\R^3$
$(4)$ : Par définition de $A$

Ainsi, $\operatorname{Mat}_{\mathcal{B}_c}(f(1,2,3))=\operatorname{Mat}_{\mathcal{B}_c}(13,6,7)$
Donc, par injectivité de $\operatorname{Mat}_{\mathcal{B}_c}$, [[$f(1,2,3)=(13,6,7)$]]`,
    },
    {
      id: 'base-image-endomorphisme-matrice',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer une base de l\'image d\'un endomorphisme défini par sa matrice (deux méthodes)',
      motsCles: ['image', 'Im(f)', 'base', 'Vect', 'famille génératrice', 'famille libre', 'rang', 'dimension', 'colonnes de la matrice', 'Mat'],
      source: 'Exercice 7, question 1) (e)',
      corps: String.raw`!! **Exercice 7 :** On considère la matrice $A=\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}$.
1) On considère $f$ l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}_r$ de $\R^3$.
(d) En déduire le rang de $f$.
(e) Déterminer une base de $\operatorname{Im}(f)$.

!! e) • __Méthode 1 :__

On a : $f\in\mathcal{L}(\R^3)$
Donc, $f\in\mathcal{L}(\R^3,\R^3)$
De plus, $\mathcal{B}_c$ est une base de $\R^3$ (base canonique de $\R^3$) et :
$$\mathcal{B}_c=((1,0,0),(0,1,0),(0,0,1))$$
Donc, par théorème,
$$\begin{aligned}\operatorname{Im}(f)=\Vect(&f(1,0,0),f(0,1,0),\\&f(0,0,1))\end{aligned}$$
De plus, par définition de $f$, $\operatorname{Mat}_{\mathcal{B}_c}(f)=A$
De plus, $\mathcal{B}_c$ est la base canonique de $\R^3$
Ainsi, par définition de $\operatorname{Mat}_{\mathcal{B}_c}(f)$, la 1ère colonne de $A$ est la matrice colonne$^{(*)}$ de $f(1,0,0)$ dans la base $\mathcal{B}_c$.
$(*)$ : des coordonnées
Donc, par définition de $A$, $\operatorname{Mat}_{\mathcal{B}_c}(f(1,0,0))=\begin{pmatrix}-1\\-1\\0\end{pmatrix}$
et donc, $\mathcal{B}_c$ étant la base canonique de $\R^3$,
$$f(1,0,0)=(-1,-1,0)$$
De même, $\begin{cases}f(0,1,0)=(4,2,2)\\f(0,0,1)=(2,1,1)\end{cases}$
Donc,
$$\begin{aligned}&\operatorname{Im}(f)\\&=\Vect((-1,-1,0),(4,2,2),(2,1,1))\\&=\Vect((-1,-1,0),2(2,1,1),(2,1,1))\\&\underset{(1)}{=}\Vect((-1,-1,0),(2,1,1))\end{aligned}$$
$(1)$ : Par propriété de « $\Vect$ »
Donc, $((-1,-1,0),(2,1,1))$ est génératrice de $\operatorname{Im}(f)$
De plus, $\operatorname{Card}(((-1,-1,0),(2,1,1)))=\underline{2}$
Or, d'après 1)d), $\rg(f)=\underline{2}$
De plus, $\rg(f)=\dim(\operatorname{Im}(f))$
Donc, $\dim(\operatorname{Im}(f))=2$
Donc, par théorème, [[$((-1,-1,0),(2,1,1))$ est une base de $\operatorname{Im}(f)$]]

!! • __Méthode 2 :__

On montre (rédigé en 1)) que : $\begin{cases}f(1,0,0)=(-1,-1,0)\\f(0,1,0)=(4,2,2)\end{cases}$
De plus, $\begin{cases}f\in\mathcal{L}(\R^3)\\(1,0,0)\in\R^3\\(0,1,0)\in\R^3\end{cases}$
Donc, $\begin{cases}f(1,0,0)\in\operatorname{Im}(f)\\f(0,1,0)\in\operatorname{Im}(f)\end{cases}$
Donc, $((-1,-1,0),(4,2,2))$ est une famille de vecteurs de $\operatorname{Im}(f)$
$\hookrightarrow$ On montre (non détaillé) qu'elle est libre dans $\operatorname{Im}(f)$.
De plus, $\operatorname{Card}(((-1,-1,0),(4,2,2)))=2$
Or, d'après 1)d), $\dim(\operatorname{Im}(f))=2$
Donc, par théorème, [[$((-1,-1,0),(4,2,2))$ est une base de $\operatorname{Im}(f)$]]`,
    },
    {
      id: 'rang-endomorphisme-matrice',
      ajoute: '2026-12-11',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer le rang d\'un endomorphisme associé à une matrice',
      motsCles: ['rang', 'rg(f)', 'endomorphisme', 'matrice dans la base canonique', 'Vect des colonnes', 'dimension'],
      source: 'Cours, exercice 9',
      corps: String.raw`!! **Exercice 9 :** On considère la matrice $A=\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}$
On considère $f$ l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}_r$ de $\R^3$.
Déterminer le rang de $f$.

Par définition, $\operatorname{Mat}_{\mathcal{B}_c}(f)=A$ $(*)$
On a :
$$\begin{aligned}&\rg(f)\\&\underset{(1)}{=}\rg\left(\operatorname{Mat}_{\mathcal{B}_c}(f)\right)\\&\underset{(2)}{=}\rg(A)\\&\underset{(3)}{=}\rg\left(\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}\right)\\&\underset{(4)}{=}\dim\left(\Vect\left(\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}\right)\right)\\&=\dim\Bigg(\Vect\Bigg(\begin{pmatrix}-1\\-1\\0\end{pmatrix},\\&\qquad2\begin{pmatrix}2\\1\\1\end{pmatrix},\begin{pmatrix}2\\1\\1\end{pmatrix}\Bigg)\Bigg)\\&\underset{(5)}{=}\dim\left(\Vect\left(\begin{pmatrix}-1\\-1\\0\end{pmatrix},\begin{pmatrix}2\\1\\1\end{pmatrix}\right)\right)\\&\underset{(6)}{=}2\end{aligned}$$
$(1)$ : Par théorème
$(2)$ : D'après $(*)$
$(3)$ : Par définition de $A$
$(4)$ : Par définition du rang d'une matrice
$(5)$ : Par propriété de « $\Vect$ »
$(6)$ : Test de liberté non détaillé

Donc, [[$\rg(f)=2$]]`,
    },
    {
      id: 'matrice-application-deux-bases',
      ajoute: '2026-12-11',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer la matrice d\'une application linéaire relativement à deux bases',
      motsCles: ['matrice d\'une application linéaire', 'deux bases', 'base canonique', 'R^4', 'R^3', 'Mat_{B4,B3}(f)', 'coordonnées'],
      source: 'Cours, exemple 23',
      corps: String.raw`!! **Exemple 23 :** Déterminer la matrice de l'application linéaire $f:\begin{array}{rcl}\R^4&\longrightarrow&\R^3\\(x,y,z,t)&\longmapsto&(x+y,y+z,z+t)\end{array}$ relativement à la base canonique de $\R^4$ et à celle de $\R^3$

Notons $\mathcal{B}_4$ la base canonique de $\R^4$
Notons $\mathcal{B}_3$ la base canonique de $\R^3$
On a : $\left\{\begin{array}{l}\mathcal{B}_4=\big((1,0,0,0),(0,1,0,0),(0,0,1,0),(0,0,0,1)\big)\\\mathcal{B}_3=\big((1,0,0),(0,1,0),(0,0,1)\big)\end{array}\right.$
On admet que l'application $f$ définie dans l'énoncé est une application linéaire de $\R^4$ dans $\R^3$
Explicitons $\operatorname{Mat}_{\mathcal{B}_4,\mathcal{B}_3}(f)$

On a :
$$\begin{aligned}&\bullet\ f(1,0,0,0)\\&=(1+0,0+0,0+0)\\&=(1,0,0)\\&=\underline{1}(1,0,0)+\underline{0}(0,1,0)+\underline{0}(0,0,1)\end{aligned}$$
$$\begin{aligned}&\bullet\ f(0,1,0,0)\\&=(0+1,1+0,0+0)\\&=(1,1,0)\\&=1(1,0,0)+1(0,1,0)+0(0,0,1)\end{aligned}$$
$$\begin{aligned}&\bullet\ f(0,0,1,0)\\&=(0+0,0+1,1+0)\\&=(0,1,1)\\&=0(1,0,0)+1(0,1,0)+1(0,0,1)\end{aligned}$$
$$\begin{aligned}&\bullet\ f(0,0,0,1)\\&=(0+0,0+0,0+1)\\&=(0,0,1)\\&=0(1,0,0)+0(0,1,0)+1(0,0,1)\end{aligned}$$
Donc, [[$\operatorname{Mat}_{\mathcal{B}_4,\mathcal{B}_3}(f)=\begin{pmatrix}1&1&0&0\\0&1&1&0\\0&0&1&1\end{pmatrix}$ où $\mathcal{B}_4$ et $\mathcal{B}_3$ désignent respectivement la base canonique de $\R^4$ et de $\R^3$]]`,
    },
    {
      id: 'matrice-identite-matrice-passage',
      ajoute: '2026-12-11',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer que $\\operatorname{Mat}_{\\mathcal{B}\',\\mathcal{B}}(\\operatorname{Id}_E)=\\mathcal{P}_{\\mathcal{B},\\mathcal{B}\'}$',
      motsCles: ['matrice de passage', 'identité', 'Id_E', 'changement de base', 'classique', 'Mat_{B\',B}(Id_E)'],
      source: 'Cours, exercice 11',
      corps: String.raw`!! **Exercice 11 :** Soit $E$ un espace vectoriel réel.
Soient $\mathcal{B}$ et $\mathcal{B}'$ deux bases de $E$.
A quoi correspond la matrice $\operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(\operatorname{Id}_E)$ ?

Dans ce qui suit, on suppose que $\dim(E)\neq0$
Posons $n=\dim(E)$
Alors, $n\in\N^*$
Or, $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $E$.
Donc, $\mathcal{B}$ et $\mathcal{B}'$ sont deux familles de vecteurs de $E$, de cardinal $n$, par théorème et par définition de $n$.
Donc, on dispose de $(e_1,\dots,e_n)\in E^n$ et de $(e_1',\dots,e_n')\in E^n$ tels que :
$$\begin{array}{l}\mathcal{B}=(e_1,\dots,e_n)\\\mathcal{B}'=(e_1',\dots,e_n')\end{array}$$

Par ailleurs, $\operatorname{Id}_E\in\mathcal{L}(E)$
Donc, $\operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(\operatorname{Id}_E)$ est la matrice carrée d'ordre $n$ dont la $j$-ième colonne est égale à la matrice des coordonnées de $\operatorname{Id}_E(e_j')$, autrement dit de $e_j'$, dans la base $\mathcal{B}$ de $E$, et ce pour tout $j\in\ent1n$.
Or, par définition, $\mathcal{P}_{\mathcal{B},\mathcal{B}'}$ est la matrice carrée d'ordre $n$ dont la $j$-ième colonne est égale à la matrice colonne des coordonnées de $e_j'$ dans la base $\mathcal{B}$ de $E$, et ce pour tout $j\in\ent1n$.

Ainsi, [[$\operatorname{Mat}_{\mathcal{B}',\mathcal{B}}(\operatorname{Id}_E)=\mathcal{P}_{\mathcal{B},\mathcal{B}'}$]]`,
    },
    {
      id: 'formule-changement-base',
      ajoute: '2026-12-11',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Matrice de $f$ dans une base à partir de sa matrice dans une autre base (formule de changement de base)',
      motsCles: ['formule de changement de base', 'matrice de passage', 'P_{B,B\'}', 'inverse', 'Mat_B(f)', 'Mat_{B\'}(f)'],
      source: 'Cours, exemples 20, 1) b)',
      corps: String.raw`b) Par définition, $f\in\mathcal{L}(\R^2)$
De plus, $\mathcal{B}$ et $\mathcal{B}'$ sont deux bases de $\R^2$.
Donc, __d'après la formule de changement de base__,
$$\operatorname{Mat}_{\mathcal{B}}(f)=\mathcal{P}_{\mathcal{B},\mathcal{B}'}\operatorname{Mat}_{\mathcal{B}'}(f)\,\mathcal{P}_{\mathcal{B}',\mathcal{B}}$$
Or, par théorème, $\mathcal{P}_{\mathcal{B}',\mathcal{B}}$ est inversible d'inverse $(\mathcal{P}_{\mathcal{B},\mathcal{B}'})$
De plus, par définition de $f$, $\operatorname{Mat}_{\mathcal{B}'}(f)=A$
Donc, $\operatorname{Mat}_{\mathcal{B}}(f)=\mathcal{P}_{\mathcal{B},\mathcal{B}'}A\,(\mathcal{P}_{\mathcal{B},\mathcal{B}'})^{-1}$

Explicitons $\mathcal{P}_{\mathcal{B},\mathcal{B}'}$
D'après 1), $\mathcal{B}'=\big((1,1),(1,-1)\big)$
D'après l'énoncé, $\mathcal{B}=\big((1,0),(0,1)\big)$
On a :
$$\begin{array}{l}\bullet\ (1,1)=\underline{1}(1,0)+\underline{1}(0,1)\\\bullet\ (1,-1)=1(1,0)+(-1)(0,1)\end{array}$$
Donc, $\mathcal{P}_{\mathcal{B},\mathcal{B}'}=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$
De plus, d'après un calcul d'inverse (non détaillé), on a :
$$(\mathcal{P}_{\mathcal{B},\mathcal{B}'})^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$$
Ainsi,
$$\begin{aligned}&\operatorname{Mat}_{\mathcal{B}}(f)\\&=\begin{pmatrix}1&1\\1&-1\end{pmatrix}\begin{pmatrix}2&0\\0&3\end{pmatrix}\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}\\&=(\dots)\\&=\frac12\begin{pmatrix}5&-1\\-1&5\end{pmatrix}\end{aligned}$$
Ainsi, [[$\operatorname{Mat}_{\mathcal{B}}(f)=\dfrac12\begin{pmatrix}5&-1\\-1&5\end{pmatrix}$]]`,
    },
    {
      id: 'matrices-semblables-meme-endomorphisme',
      ajoute: '2026-12-11',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer que deux matrices représentant le même endomorphisme sont semblables',
      motsCles: ['semblables', 'matrices semblables', 'même endomorphisme', 'deux bases', 'formule de changement de base', 'Mat_C(f)'],
      source: 'Cours, exercice 10, 3) (a)',
      corps: String.raw`!! **Exercice 10 :** On considère la matrice $A=\begin{pmatrix}-1&4&2\\-1&2&1\\0&2&1\end{pmatrix}$.
On considère $f$ l'endomorphisme de $\R^3$ dont $A$ est la matrice dans la base canonique $\mathcal{B}$ de $\R^3$.
On note $u=(1,0,1)$, $v=(1,1,0)$ et $w=(1,1,1)$.
On note $\mathcal{C}=(u,v,w)$.
1) Montrer que $\mathcal{C}$ est une base de $\R^3$.
2) Déterminer la matrice $T=\operatorname{Mat}_{\mathcal{C}}(f)$.
3) (a) Justifier que $A$ et $T$ sont semblables.

3)a) D'après 1), $\mathcal{C}$ est une base de $\R^3$
De plus, $\mathcal{B}$ est une base de $\R^3$
Par ailleurs, $f\in\mathcal{L}(\R^3)$
De plus, $\left\{\begin{array}{ll}A=\operatorname{Mat}_{\mathcal{B}}(f)&\text{par définition de }f\\T=\operatorname{Mat}_{\mathcal{C}}(f)&\text{d'après 2)}\end{array}\right.$

Donc $A$ et $T$ représentent le même endomorphisme dans des bases de $\R^3$ éventuellement différentes.
Donc, par théorème (conséquence de la formule de changement de base), [[$A$ et $T$ sont semblables.]]`,
    },
    {
      id: 'bijectivite-noyau-image-endomorphisme',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déduire la bijectivité, le noyau et l\'image d\'un endomorphisme de sa matrice',
      motsCles: ['bijective', 'noyau', 'image', 'injectif', 'surjectif', 'inversible'],
      source: 'DS n° 1, questions 9) (a) et (b)',
      corps: String.raw`!! • Montrons que $f$ est bijective.

D'après 7), $A$ est inversible.
Notons $\mathcal{B}$ la base canonique de $\R^4$.
D'après 8) (b), $A=\operatorname{Mat}_{\mathcal{B}}(f)$.
Donc, $\operatorname{Mat}_{\mathcal{B}}(f)$ est inversible.
Donc, par théorème, [[$f$ est bijective.]]

!! • Déterminons le noyau et l'image de $f$.

D'après 9) (a), $f$ est un endomorphisme bijectif de $\R^4$.
Donc, $f$ est un endomorphisme à la fois injectif et surjectif de $\R^4$.
Donc, par théorème, [[$\ker(f)=\{0_{\R^4}\}$ et $\operatorname{Im}(f)=\R^4$.]]`,
    },
    {
      id: 'montrer-automorphisme',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Montrer qu\'une application est un automorphisme',
      motsCles: ['automorphisme', 'endomorphisme', 'injective', 'bijective', 'noyau', 'dimension finie', 'théorème du rang', 'caractérisation des automorphismes'],
      source: 'Exercice 6, question 1)',
      corps: String.raw`!! **Exercice 6 :** Soit $f$ l'application définie par :
$$\begin{aligned}f:M_{2,1}(\R)&\longrightarrow M_{2,1}(\R)\\\begin{pmatrix}x\\y\end{pmatrix}&\longmapsto\begin{pmatrix}x-3y\\2y\end{pmatrix}\end{aligned}$$
1) Montrer que $f$ est un automorphisme de $M_{2,1}(\R)$.

1) Montrons que $f$ est un automorphisme de $M_{2,1}(\R)$
D'après exemple 5, $f$ est un endomorphisme de $M_{2,1}(\R)$
De plus, $\operatorname{Ker}(f)=\{0_{M_{2,1}(\R)}\}$
Donc, par théorème, $f$ est injective
Or, $M_{2,1}(\R)$ est de dimension finie.
Donc, par théorème __(caractérisation des automorphismes en dimension finie (conséquence du théorème du rang))__,
$f$ est bijective
Donc, $f$ est un endomorphisme bijectif de $M_{2,1}(\R)$.
Donc, [[$f$ est un automorphisme de $M_{2,1}(\R)$.]]`,
    },
    {
      id: 'automorphisme-reciproque',
      ajoute: '2026-11-25',
      domaine: 'algebre',
      chapitre: 'Applications linéaires',
      titre: 'Déterminer l\'automorphisme réciproque',
      motsCles: ['automorphisme', 'réciproque', 'bijection réciproque', 'inverse', 'système'],
      source: 'Exercice 6, question 2)',
      corps: String.raw`!! **Exercice 6 :** Soit $f$ l'application définie par :
$$\begin{aligned}f:M_{2,1}(\R)&\longrightarrow M_{2,1}(\R)\\\begin{pmatrix}x\\y\end{pmatrix}&\longmapsto\begin{pmatrix}x-3y\\2y\end{pmatrix}\end{aligned}$$
2) Déterminer l'automorphisme réciproque de $f$.

2) D'après 1), $f$ est un automorphisme de $M_{2,1}(\R)$.
Donc, $f$ est bijective de $M_{2,1}(\R)$ dans lui-même.
Donc, $f$ admet une bijection réciproque et, par théorème, $f^{-1}$ est une application linéaire de $M_{2,1}(\R)$ dans lui-même.
Donc, $f^{-1}$ est un automorphisme de $M_{2,1}(\R)$.
Explicitons $f^{-1}(Y)$, et ce pour tout $Y\in M_{2,1}(\R)$.
Soit $Y=\begin{pmatrix}y_1\\y_2\end{pmatrix}\in M_{2,1}(\R)$.
Soit $X=\begin{pmatrix}x_1\\x_2\end{pmatrix}\in M_{2,1}(\R)$.
Alors :
$$\begin{aligned}f(X)=Y&\Longleftrightarrow f\left(\begin{pmatrix}x_1\\x_2\end{pmatrix}\right)=\begin{pmatrix}y_1\\y_2\end{pmatrix}\\&\Longleftrightarrow\begin{pmatrix}x_1-3x_2\\2x_2\end{pmatrix}=\begin{pmatrix}y_1\\y_2\end{pmatrix}\\&\Longleftrightarrow\begin{cases}x_1-3x_2=y_1\\2x_2=y_2\end{cases}\\&\underset{(1)}{\Longleftrightarrow}\begin{cases}x_1-3x_2=y_1\\x_2=\frac{1}{2}y_2\end{cases}\\&\Longleftrightarrow\begin{cases}x_1=y_1+3x_2\\x_2=\frac{1}{2}y_2\end{cases}\\&\Longleftrightarrow\begin{cases}x_1=y_1+\frac{3}{2}y_2\\x_2=\frac{1}{2}y_2\end{cases}\end{aligned}$$
$(1)$ : Car $2\neq0$.
$$\begin{aligned}&\Longleftrightarrow\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}y_1+\frac{3}{2}y_2\\\frac{1}{2}y_2\end{pmatrix}\\&\Longleftrightarrow\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}1&3/2\\0&1/2\end{pmatrix}\begin{pmatrix}y_1\\y_2\end{pmatrix}\\&\Longleftrightarrow X=\begin{pmatrix}1&3/2\\0&1/2\end{pmatrix}Y\end{aligned}$$
Donc, [[$\begin{aligned}f^{-1}:M_{2,1}(\R)&\longrightarrow M_{2,1}(\R)\\Y&\longmapsto\begin{pmatrix}1&3/2\\0&1/2\end{pmatrix}Y\end{aligned}$]]`,
    },
    {
      id: 'spectre-matrice-triangulaire',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: 'Déterminer le spectre d\'une matrice triangulaire',
      motsCles: ['spectre', 'valeurs propres', 'triangulaire', 'coefficients diagonaux'],
      source: 'DS n° 2, question 4) (a), remarque',
      corps: String.raw`Nous avons :
$$M=\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}$$
Donc, $M$ est une matrice triangulaire dont les coefficients diagonaux sont $0$, $0$ et $1$.
Donc, par théorème, le spectre de $M$ est égal à $\{0;0;1\}$, autrement dit, à $\{0;1\}$.
Donc, d'après ce qui précède, [[$\Sp(M)=\{0;1\}$.]]`,
    },
    {
      id: 'sous-espace-propre-base',
      ajoute: '2026-11-09',
      domaine: 'algebre',
      chapitre: 'Réduction',
      titre: 'Expliciter un sous-espace propre et en donner une base',
      motsCles: ['sous-espace propre', 'base', 'vect', 'libre', 'génératrice'],
      source: 'DS n° 2, question 4) (b)',
      corps: String.raw`Soit $X=\begin{pmatrix}x\\y\\z\end{pmatrix}\in M_{3,1}(\R)$.
Alors :
$$\begin{aligned}X\in E_\lambda(M)&\Longleftrightarrow X\in E_1(M)\\&\Longleftrightarrow MX=1X\\&\Longleftrightarrow\begin{pmatrix}0&0&1\\0&0&1\\0&0&1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x\\y\\z\end{pmatrix}\\&\Longleftrightarrow\begin{cases}z=x\\z=y\\z=z\end{cases}\\&\Longleftrightarrow x=z\text{ et }y=z\\&\Longleftrightarrow X=\begin{pmatrix}z\\z\\z\end{pmatrix}\\&\Longleftrightarrow X=z\begin{pmatrix}1\\1\\1\end{pmatrix}\end{aligned}$$
Ainsi, $E(\lambda,M)=\operatorname{vect}\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$.
De plus, $\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)\in(M_{3,1}(\R))^1$.
Donc, par théorème, $E(\lambda,M)$ est un sous-espace vectoriel de l'espace vectoriel de référence $M_{3,1}(\R)$.
D'après ce qui précède, $\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$ est génératrice de $E(\lambda,M)$.
De plus, $\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$ est libre dans $E(\lambda,M)$ en tant que famille réduite à un unique vecteur non nul de $E(\lambda,M)$.
Libre dans $E(\lambda,M)$ et génératrice de $E(\lambda,M)$, $\left(\begin{pmatrix}1\\1\\1\end{pmatrix}\right)$ est une base de $E(\lambda,M)$.`,
    },
    {
      id: 'fonction-bien-definie',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Montrer qu\'une fonction est bien définie',
      motsCles: ['ensemble de définition', 'composition', 'logarithme', 'strictement positive'],
      source: 'DS n° 1, question 4)',
      corps: String.raw`Comme $a>0$ et $2>0$ et $\exp$ est strictement positive sur $\R$ :
$$\forall x\in\R,\ \frac{e^{ax}+e^{-ax}}{2a}>0$$
De plus, $\ln$ est définie sur $\R_+^*$.
Donc, $x\mapsto\ln\left(\dfrac{e^{ax}+e^{-ax}}{2a}\right)$ est définie sur $\R$.
Ainsi, [[$f_a$ est définie sur $\R$.]]`,
    },
    {
      id: 'parite-fonction',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Étudier la parité d\'une fonction et l\'interpréter géométriquement',
      motsCles: ['paire', 'impaire', 'symétrie', 'centrée en 0'],
      source: 'DS n° 1, question 5)',
      corps: String.raw`$f_a$ est, d'après 4), définie sur $\R$ et $\R$ est une partie de $\R$ centrée en $0$ ($\forall x\in\R$, $-x\in\R$).
De plus, pour tout $x\in\R$ :
$$\begin{aligned}f_a(-x)&=\ln\left(\frac{e^{a(-x)}+e^{-a(-x)}}{2a}\right)\\&=\ln\left(\frac{e^{-ax}+e^{ax}}{2a}\right)\\&=\ln\left(\frac{e^{ax}+e^{-ax}}{2a}\right)\\&=f_a(x)\end{aligned}$$
Ainsi, [[$f_a$ est paire.]]
Ainsi, [[la représentation graphique $(C_a)$ de $f_a$ est symétrique par rapport à la droite d'équation $x=0$ (l'axe des ordonnées).]]`,
    },
    {
      id: 'derivabilite-quotient',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Justifier la dérivabilité d\'un quotient et calculer sa dérivée',
      motsCles: ['dérivable', 'quotient', 'composition', 'produit', 'dérivée'],
      source: 'DS n° 2, question 5) (a)',
      corps: String.raw`Par définition :
$$\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ f(x)=\frac{-x}{(1-x)\ln(1-x)}$$
Or, $x\mapsto1-x$ est dérivable sur $\R$ (en tant que fonction affine) a fortiori sur $]-\infty,0[\,\cup\,]0,1[$ et
$$\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ 1-x>0$$
De plus, $x\mapsto\ln(x)$ est dérivable sur $\R_+^*$.
Donc, par composition et produit, $x\mapsto(1-x)\ln(1-x)$ est dérivable sur $]-\infty,0[\,\cup\,]0,1[$.
De plus, $\forall x\in\,]-\infty,0[\,\cup\,]0,1[$, $(1-x)\ln(1-x)\neq0$.
Enfin, $x\mapsto-x$ est dérivable sur $\R$ (en tant que fonction affine) a fortiori sur $]-\infty,0[\,\cup\,]0,1[$.
Ainsi, $f$ est dérivable sur $]-\infty,0[\,\cup\,]0,1[$ en tant que quotient de deux telles fonctions dont le dénominateur ne s'annule pas sur $]-\infty,0[\,\cup\,]0,1[$.
Les formules de dérivation usuelles donnent :
$$\begin{aligned}\forall x\in\,]-\infty,0[\,\cup\,]0,1[,\ f'(x)&=\frac{(-1)\times(1-x)\ln(1-x)-(-x)\left(-\ln(1-x)+(1-x)\dfrac{-1}{1-x}\right)}{((1-x)\ln(1-x))^2}\\&=-\frac{\ln(1-x)+x}{((1-x)\ln(1-x))^2}\end{aligned}$$
Ainsi, [[$\forall x\in\,]-\infty,0[\,\cup\,]0,1[$, $f'(x)=-\dfrac{\ln(1-x)+x}{((1-x)\ln(1-x))^2}$]]`,
    },
    {
      id: 'derivabilite-sens-variations',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Fonctions',
      titre: 'Étudier la dérivabilité d\'une fonction et en déduire son sens de variations',
      motsCles: ['dérivabilité', 'dérivée', 'sens de variation', 'variations', 'signe de la dérivée', 'strictement croissante', 'strictement décroissante', 'fonctions de référence'],
      corps: String.raw`Soit $f$ la fonction définie sur $\R_+^*$ par :
$$\forall t\in\R_+^*,\ f(t)=t+\frac1t$$

**1)** $t\mapsto t$ et $t\mapsto\dfrac1t$ sont dérivables sur $\R_+^*$ (fonctions de référence)
Ainsi, $f$ est dérivable sur $\R_+^*$ en tant que somme de deux telles fonctions, et les formules de dérivation usuelles donnent :
$$\begin{aligned}\forall t\in\R_+^*,\ f'(t)&=1-\frac1{t^2}\\&=\frac{t^2-1}{t^2}\\&=\frac{(t+1)(t-1)}{t^2}\end{aligned}$$
Ainsi, [[$f$ est dérivable sur $\R_+^*$ et $\forall t\in\R_+^*$, $f'(t)=\dfrac{(t+1)(t-1)}{t^2}$.]]

**2)** D'après **1)**, $f$ est dérivable sur $\R_+^*$ et
$$\forall t\in\R_+^*,\ f'(t)=\frac{(t+1)(t-1)}{t^2}$$
Or, $\forall t\in\R_+^*$, $t^2>0$ et $t+1>0$
Ainsi :
$$\begin{aligned}\forall t\in\R_+^*,\ f'(t)>0\ &\Leftrightarrow\ t-1>0\\&\Leftrightarrow\ t>1\end{aligned}$$
De même :
$$\forall t\in\R_+^*,\ f'(t)=0\ \Leftrightarrow\ t=1$$
Ainsi, par théorème, [[$f$ est strictement décroissante sur $]0,1]$ et strictement croissante sur $[1,+\infty[$.]]`,
    },
    {
      id: 'integrale-bien-definie',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Montrer qu\'une intégrale est un réel bien défini',
      motsCles: ['intégrale', 'continue', 'segment', 'composition'],
      source: 'DS n° 1, question 17)',
      corps: String.raw`Soit $n\in\N$.
Soit $y\in\,]-1,1[$.
$g$ est dérivable sur $\R$ d'après 11).
Donc, $g$ est continue sur $\R$, à valeurs dans $\R$.
Or, $x\mapsto x^n$ est continue sur $\R$.
Donc, par composition, $u\mapsto(g(u))^n$ est continue sur $\R$.
Donc, pour tout $(a,b)\in\R^2$, $\displaystyle\int_a^b(g(u))^n\,du$ est un réel correctement défini.
Or, comme $y\in\,]-1,1[$, $t_y$ est un réel correctement défini, d'après 12) (a).
Donc, $(0,t_y)$ est un couple de réels bien définis.
Donc, en particulier, $\displaystyle\int_0^{t_y}(g(u))^n\,du$ est un réel correctement défini.
Donc, [[$I_n(y)$ est un réel correctement défini, et ce pour tout $n\in\N$, pour tout $y\in\,]-1,1[$.]]`,
    },
    {
      id: 'positivite-integration',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Utiliser la positivité de l\'intégration',
      motsCles: ['positivité', 'intégrale positive', 'sans calcul', 'bornes dans l\'ordre croissant', 'composition'],
      source: 'Exemple 4',
      corps: String.raw`!! **Exemple 4 :** Montrer, sans calcul, que $\displaystyle\int_1^2\ln(1+t)\,dt$ est un réel positif correctement défini.

$t\mapsto1+t$ est continue sur $\R$ a fortiori sur $[1,2]$ car affine.
De plus : $\forall t\in[1,2]$, $t+1\geqslant1+1\ \underline{>0}$ $(A)$
Par ailleurs, $t\mapsto\ln(t)$ est continue sur $\underline{\R_+^*}$
Donc, par composition, $t\mapsto\ln(1+t)$ est continue sur $[1,2]$.

D'après $(A)$,
$$\forall t\in[1,2],\ t+1\geqslant2\geqslant1>0$$
Donc, par croissance de $\ln$ sur $\R_+^*$, $\forall t\in[1,2]$, $\ln(t+1)\geqslant\ln(1)$
Or, $\ln(1)=0$
Donc :
$$\forall t\in[1,2],\ \ln(t+1)\geqslant0$$

Donc, par __propriété de positivité de l'intégration__ (l'intégrande étant continue sur $[1,2]$ et les bornes étant rangées dans l'ordre croissant $(1\leqslant2)$) :
$$\int_1^2\ln(1+t)\,dt\geqslant0$$
Donc, [[$\displaystyle\int_1^2\ln(1+t)\,dt$ est un réel positif bien défini.]]`,
    },
    {
      id: 'croissance-integration',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Utiliser la croissance de l\'intégration',
      motsCles: ['croissance', 'encadrement', 'inégalité', 'ln(n+1)-ln(n)', 'classique', 'bornes dans l\'ordre croissant'],
      source: 'Exemple 5',
      corps: String.raw`!! **Exemple 5 :** (Classique) Montrer que :
$$\forall n\in\N^*,\ \frac1{n+1}\leqslant\ln(n+1)-\ln(n)\leqslant\frac1n$$

Soit $n\in\N^*$
On a : $\forall t\in[n,n+1]$, $0<n\leqslant t\leqslant n+1$
Par décroissance de $t\mapsto\dfrac1t$ sur $\R_+^*$,
$$\forall t\in[n,n+1],\ \frac1{n+1}\leqslant\frac1t\leqslant\frac1n$$
Donc, par __propriété de croissance de l'intégration__ (les intégrandes mises en jeu étant continues sur $[n,n+1]$ et les bornes étant rangées dans l'ordre croissant $(n\leqslant n+1)$) :
$$\begin{aligned}&\int_n^{n+1}\frac1{n+1}\,dt\leqslant\int_n^{n+1}\frac1t\,dt\\&\leqslant\int_n^{n+1}\frac1n\,dt\quad(*)\end{aligned}$$

Or,
$$\begin{aligned}\bullet\ \int_n^{n+1}\frac1t\,dt&\underset{(1)}{=}\Big[\ln(t)\Big]_{t=n}^{t=n+1}\\&=\ln(n+1)-\ln(n)\end{aligned}$$
$(1)$ : car $[n,n+1]\subset\R_+^*$
$$\begin{aligned}\bullet\ &\int_n^{n+1}\frac1{n+1}\,dt\\&=\left[\frac1{n+1}t\right]_{t=n}^{t=n+1}\\&=\frac1{n+1}(n+1)-\frac1{n+1}(n)\\&=\frac1{n+1}(n+1-n)\\&=\frac1{n+1}\end{aligned}$$
$\bullet$ De même qu'au niveau du point $\bullet$ précédent, $\displaystyle\int_n^{n+1}\frac1n\,dt=\frac1n$

Donc, d'après $(*)$ et les 3 points $\bullet$ précédents,
[[$\dfrac1{n+1}\leqslant\ln(n+1)-\ln(n)\leqslant\dfrac1n$, et ce pour tout $n\in\N^*$]]`,
    },
    {
      id: 'integration-par-parties',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Utiliser la formule d\'intégration par parties',
      motsCles: ['intégration par parties', 'IPP', 'classe C1', 'ln(t)/t²', 'calculer une intégrale'],
      source: 'Exemples 7',
      corps: String.raw`!! **Exemples 7 :** 2) Calculer, sous réserve d'existence, $\displaystyle\int_1^e\frac{\ln(t)}{t^2}\,dt$.

2) Posons : $\forall t\in[1,e]$, $\left\{\begin{array}{l}u(t)=-\dfrac1t\\[1ex]v(t)=\ln(t)\end{array}\right.$

Alors, $u$ et $v$ sont de classe $C^1$ sur $[1,e]$ a fortiori dérivables sur $[1,e]$
$$\forall t\in[1,e],\ \left\{\begin{array}{l}u'(t)=\dfrac1{t^2}\\[1ex]v'(t)=\dfrac1t\end{array}\right.$$

Donc, __d'après la formule d'intégration par parties__ $(*)$ :
$$\begin{aligned}&\int_1^e\frac{\ln(t)}{t^2}\,dt\\&=\int_1^e\frac1{t^2}\ln(t)\,dt\\&=\int_1^eu'(t)v(t)\,dt\\&\underset{(*)}{=}\Big[u(t)v(t)\Big]_{t=1}^{t=e}-\int_1^eu(t)v'(t)\,dt\\&=\left[-\frac1t\ln(t)\right]_{t=1}^{t=e}-\int_1^e-\frac1t\times\frac1t\,dt\\&=-\frac1e\ln(e)+\frac11\ln(1)-\int_1^e-\frac1{t^2}\,dt\\&=-\frac1e-\left[\frac1t\right]_{t=1}^{t=e}\\&=-\frac1e-\left(\frac1e-\frac11\right)\\&=1-\frac2e\end{aligned}$$

Donc, [[$\displaystyle\int_1^e\frac{\ln(t)}{t^2}\,dt=1-\frac2e$]]`,
    },
    {
      id: 'changement-variable-affine',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Changement de variable affine',
      motsCles: ['changement de variable', 'affine', 'u=5t+2', 'bornes', 'linéarité'],
      source: 'Exemples 8',
      corps: String.raw`!! **Exemples 8 :** 1) Soit $h$ une fonction continue sur $\R$.
Exprimer $\displaystyle\int_0^1h(5t+2)\,dt$ en fonction de $\displaystyle\int_2^7h(u)\,du$.

1) Considérons le changement de variable __affine__ « $u=5t+2$ ».
Donc, « $t=\dfrac15(u-2)$ »
Donc, « $dt=\dfrac15du$ »
De plus, $\left\{\begin{array}{l}\text{si « }t=0\text{ », alors « }u=5\times0+2=2\text{ »}\\\text{si « }t=1\text{ », alors « }u=5\times1+2=7\text{ »}\end{array}\right.$

Donc, __d'après la formule de changement de variable__,
$$\int_0^1h(5t+2)\,dt=\int_2^7h(u)\frac15\,du$$
Donc, par linéarité de l'intégration, [[$\displaystyle\int_0^1h(5t+2)\,dt=\frac15\int_2^7h(u)\,du$]]`,
    },
    {
      id: 'changement-variable-non-affine',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Changement de variable non affine',
      motsCles: ['changement de variable', 'non affine', 'u=e^x', 'classe C1', 'strictement monotone', 'théorème de changement de variable'],
      source: 'Exemples 8',
      corps: String.raw`!! **Exemples 8 :** 2) Calculer $\displaystyle\int_0^1\frac{e^x}{1+e^{-x}}\,dx$ à l'aide du changement de variable « $u=e^x$ ».

2) Calculons $\displaystyle\int_0^1\frac{e^x}{1+e^{-x}}\,dx$ à l'aide du changement de variable __non affine « $u=e^x$ »__
On a :
$$\begin{gathered}\forall x\in[0,1],\ \forall u\in\overset{\rouge{[e^0;\,e^1]}}{[1,e]},\\u=e^x\Longrightarrow x=\ln(u)\end{gathered}$$
De plus, $u\mapsto\ln(u)$ est de classe $C^1$ sur $[1,e]$ a fortiori dérivable sur $[1,e]$ et :
$$\forall u\in[1,e],\ \ln'(u)=\frac1u$$
Par ailleurs, $u\mapsto\ln(u)$ est strictement monotone sur $[1,e]$.
Donc, __d'après le théorème de changement de variable__,
$$\begin{aligned}&\int_0^1\frac{e^x}{1+e^{-x}}\,dx\\&=\int_1^e\frac u{1+e^{-\ln(u)}}\frac1u\,du\quad(*)\end{aligned}$$

Or :
$$\begin{aligned}&\int_1^e\frac u{1+e^{-\ln(u)}}\frac1u\,du\\&=\int_1^e\frac1{1+e^{-\ln(u)}}\,du\\&=\int_1^e\frac1{1+\frac1{e^{\ln(u)}}}\,du\\&=\int_1^e\frac1{1+\frac1u}\,du\\&=\int_1^e\frac1{\frac{u+1}u}\,du\\&=\int_1^e\frac u{u+1}\,du\\&=\int_1^e\frac{u+1-1}{u+1}\,du\\&=\int_1^e\left(1-\frac1{u+1}\right)du\\&\underset{(1)}{=}\Big[u-\ln(u+1)\Big]_{u=1}^{u=e}\\&=e-\ln(e+1)-(1-\ln(2))\\&=e-1+\ln(2)-\ln(e+1)\\&=e-1+\ln\left(\frac2{e+1}\right)\end{aligned}$$
$(1)$ : Car : $\forall u\in[1,e]$, $u+1>0$

Donc, d'après $(*)$, [[$\displaystyle\int_0^1\frac{e^x}{1+e^{-x}}\,dx=e-1+\ln\left(\frac2{e+1}\right)$]]`,
    },
    {
      id: 'integrale-continue-par-morceaux',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Intégrale d\'une fonction continue par morceaux sur un segment',
      motsCles: ['continue par morceaux', 'partie entière', 'limite finie à gauche et à droite', 'Chasles', 'segment'],
      source: 'Exemple 10',
      corps: String.raw`!! **Exemple 10 :** Calculer $\displaystyle\int_0^2\lfloor x\rfloor\,dx$, après avoir montré que cette intégrale est correctement définie.

Posons, pour tout $x\in[0,2]$, $f(x)=\lfloor x\rfloor$
Alors, $f$ est continue sur $[0,2]$ sauf en $1$ et en $2$, points sur lesquels $f$ admet une limite __finie__ à gauche et à droite
Donc, $f$ est continue par morceaux sur $[0,2]$

Donc, $\displaystyle\int_0^2\lfloor x\rfloor\,dx$ est un réel bien défini.
Or, $$\begin{aligned}\forall x\in[0,2],\ f(x)&=\lfloor x\rfloor\\&=\left\{\begin{array}{l}0\text{ si }x\in[0,1[\\1\text{ si }x\in[1,2[\\2\text{ si }x=2\end{array}\right.\end{aligned}$$

Donc, $$\begin{aligned}\int_0^2\lfloor x\rfloor\,dx&\underset{(1)}{=}\int_0^10\,dx+\int_1^21\,dx\\&=0+\Big[t\Big]_{t=1}^{t=2}\\&=0+2-1\\&=1\end{aligned}$$
$(1)$ : D'après la définition de l'intégrale d'une fonction continue par morceaux sur un segment
Donc, [[$\displaystyle\int_0^2\lfloor x\rfloor\,dx=1$]]`,
    },
    {
      id: 'suite-integrales-bien-definie',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Montrer qu\'une suite définie par une intégrale est bien définie',
      motsCles: ['suite d\'intégrales', 'bien définie', 'correctement définie', 'continue', 'produit', 'I_n'],
      source: 'Cours, exercice 1',
      corps: String.raw`!! **Exercice 1 :** On considère la suite $(I_n)_{n\in\N}$ définie par :
$$\forall n\in\N,\ I_n=\int_0^1t^ne^t\,dt$$
1) Montrer que la suite $(I_n)_{n\in\N}$ est correctement définie.

1) Soit $n\in\N$.
$\left\{\begin{array}{l}t\mapsto t^n\text{ est continue sur }\R\text{ car polynomiale}\\t\mapsto e^t\text{ est continue sur }\R\end{array}\right.$
Donc, par produit, $t\mapsto t^ne^t$ est __continue__ sur $\R$.
Or, $\R$ est un intervalle contenant $0$ et $1$
Donc, $\displaystyle\int_0^1t^ne^t\,dt$ est un réel bien défini.
Donc, $I_n$ est un réel bien défini, et ce pour tout $n\in\N$.
Donc, [[$(I_n)_{n\in\N}$ est une suite de nombres réels bien définie]]`,
    },
    {
      id: 'suite-integrales-monotonie',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Montrer qu\'une suite définie par une intégrale est décroissante (ou croissante)',
      motsCles: ['suite d\'intégrales', 'décroissante', 'croissante', 'monotonie', 'I_{n+1}-I_n', 'croissance de l\'intégration', 'linéarité'],
      source: 'Cours, exercice 1',
      corps: String.raw`!! **Exercice 1 :** On considère la suite $(I_n)_{n\in\N}$ définie par :
$$\forall n\in\N,\ I_n=\int_0^1t^ne^t\,dt$$
3) (a) Montrer que $(I_n)_{n\in\N}$ est décroissante.

3) a) Montrons que $(I_n)_{n\in\N}$ est décroissante.
Soit $n\in\N$.
Alors :
$$\begin{aligned}&I_{n+1}-I_n\\&=\int_0^1t^{n+1}e^t\,dt-\int_0^1t^ne^t\,dt\\&\underset{(1)}{=}\int_0^1e^t(t^{n+1}-t^n)\,dt\\&=\int_0^1t^ne^t(t-1)\,dt\end{aligned}$$
$(1)$ : Par linéarité de l'intégration
Or :
$$\forall t\in[0,1],\ \left\{\begin{array}{l}t^n\geqslant0\\e^t\geqslant0\\t\leqslant1\end{array}\right.$$
Donc :
$$\forall t\in[0,1],\ \left\{\begin{array}{l}t^n\geqslant0\\e^t\geqslant0\\t-1\leqslant0\end{array}\right.$$
Donc, $\forall t\in[0,1]$, $t^ne^t(t-1)\leqslant0$

Donc, __par propriété de croissance de l'intégration__ (les intégrandes mises en jeu sont continues sur $[0,1]$ et les bornes sont rangées dans l'ordre croissant $(0\leqslant1)$)
$$\int_0^1t^ne^t(t-1)\,dt\leqslant\int_0^10\,dt$$
Or :
$$\begin{aligned}&\bullet\ \int_0^1t^ne^t(t-1)\,dt=I_{n+1}-I_n\\&\bullet\ \int_0^10\,dt=0\end{aligned}$$
Donc, $I_{n+1}-I_n\leqslant0$, et ce pour tout $n\in\N$.
Donc, [[$(I_n)_{n\in\N}$ est décroissante]]`,
    },
    {
      id: 'suite-integrales-recurrence-ipp',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Exprimer $I_{n+1}$ en fonction de $I_n$',
      motsCles: ['suite d\'intégrales', 'relation de récurrence', 'intégration par parties', 'IPP', 'I_{n+1}'],
      source: 'Cours, exercice 1',
      corps: String.raw`!! **Exercice 1 :** On considère la suite $(I_n)_{n\in\N}$ définie par :
$$\forall n\in\N,\ I_n=\int_0^1t^ne^t\,dt$$
5) (a) Montrer que :
$$\forall n\in\N,\ I_{n+1}=e-(n+1)I_n$$

Penser nécessairement à une intégration par parties.`,
    },
    {
      id: 'fonction-integrale-domaine-definition',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Domaine de définition d\'une fonction définie par une intégrale',
      motsCles: ['domaine de définition', 'D_F', 'fonction définie par une intégrale', 'double inclusion', 'continue', 'F(x)'],
      source: 'Cours, exercice 2',
      corps: String.raw`!! **Exercice 2 :** (Inspiré de **EML 1996 E**)
On considère la fonction $F$ définie par :
$$F:x\mapsto\int_0^x\frac1{t^2+1}\,dt$$
1) Montrer que $\mathcal D_F=\R$.

1) Montrons que $\mathcal D_F=\R$.
$\bullet$ $F$ étant manifestement une fonction de la variable réelle à valeurs dans $\R$, __$\mathcal D_F\subset\R$__

$\bullet$ Soit $x\in\R$.
Posons, pour tout $t\in\R$, $f(t)=\dfrac1{1+t^2}$
$t\mapsto t^2+1$ est continue sur $\R$ car polynomiale
De plus : $\forall t\in\R$, $t^2\geqslant0$
Donc, $\forall t\in\R$, $t^2+1\geqslant1>0$
Donc, $\forall t\in\R$, $t^2+1\neq0$
Donc, $f$ est continue sur $\R$ en tant qu'inverse d'une telle fonction ne s'annulant pas sur $\R$.
De plus, $\R$ est un intervalle contenant $0$ et $x$.
Donc, $\displaystyle\int_0^xf(t)\,dt$ est un réel bien défini.
Donc, $F(x)$ est un réel bien défini, et ce pour tout $x\in\R$
Donc, $\R\subset\mathcal D_F$.

Donc, __par double inclusion__, [[$\mathcal D_F=\R$.]]`,
    },
    {
      id: 'fonction-integrale-imparite',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Montrer qu\'une fonction définie par une intégrale est impaire',
      motsCles: ['impaire', 'imparité', 'centré en 0', 'changement de variable', 'u=-t', 'variable muette', 'fonction définie par une intégrale'],
      source: 'Cours, exercice 2',
      corps: String.raw`!! **Exercice 2 :** (Inspiré de **EML 1996 E**)
On considère la fonction $F$ définie par :
$$F:x\mapsto\int_0^x\frac1{t^2+1}\,dt$$
2) Montrer que $F$ est une fonction impaire.

2) Montrons que $F$ est impaire
$\bullet$ D'après 1), $\mathcal D_F=\R$
Or : $\forall x\in\R$, $-x\in\R$
Donc, $\mathcal D_F$ est « centré en $0$ ».

$\bullet$ Soit $x\in\R$
Alors,
$$F(-x)=\int_0^{-x}\frac1{1+t^2}\,dt$$
Effectuons le __changement de variable affine « $u=-t$ »__.
Alors, « $t=-u$ »
Donc, « $dt=(-1)du$ »
Si « $t=0$ », alors « $u=-0=0$ »
Si « $t=-x$ », alors « $u=-(-x)=x$ »

Donc, __d'après le théorème de changement de variable__,
$$\int_0^{-x}\frac1{1+t^2}\,dt=\int_0^x\frac1{1+(-u)^2}(-1)\,du$$
Donc,
$$\begin{aligned}F(-x)&\underset{(0)}{=}\int_0^x\frac1{1+u^2}(-1)\,du\\&\underset{(1)}{=}-\int_0^x\frac1{1+u^2}\,du\\&\underset{(2)}{=}-\int_0^x\frac1{1+t^2}\,dt\\&=-F(x)\end{aligned}$$
$(0)$ : Par parité de $u\mapsto u^2$
$(1)$ : Par linéarité de l'intégration
$(2)$ : D'après le caractère muet des variables d'intégration.

Donc, $F(-x)=-F(x)$, et ce pour tout $x\in\R$.

Donc, d'après les deux points $\bullet$ précédents, [[$F$ est impaire]]`,
    },
    {
      id: 'theoreme-fondamental-integration',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Utiliser le théorème fondamental de l\'intégration',
      motsCles: ['théorème fondamental', 'primitive', 's\'annulant en 0', 'classe C1', 'dérivée', 'F\'', 'fonction définie par une intégrale'],
      source: 'Cours, exercice 2',
      corps: String.raw`!! **Exercice 2 :** (Inspiré de **EML 1996 E**)
On considère la fonction $F$ définie par :
$$F:x\mapsto\int_0^x\frac1{t^2+1}\,dt$$
3) (a) Montrer que $F$ est $C^1$ sur $\R$ et calculer $F'$.

3) a)
On a :
$$\forall x\in\R,\ F(x)=\int_0^x\frac1{1+t^2}\,dt$$
Or,
$\bullet$ $t\mapsto\dfrac1{1+t^2}$ est continue sur $\R$ d'après 1)
$\bullet$ $0\in\R$
$\bullet$ $\R$ est un intervalle

Donc, d'après __le théorème fondamental de l'intégration__,
$F$ est l'unique primitive de $t\mapsto\dfrac1{1+t^2}$ sur $\R$ s'annulant en $0$.
Donc, $F$ est en particulier dérivable sur $\R$ et :
$$\forall x\in\R,\ F'(x)=\frac1{1+x^2}$$
Or, $x\mapsto\dfrac1{1+x^2}$ est continue sur $\R$
Donc, $F$ est dérivable sur $\R$ et $F'$ est continue sur $\R$
Donc, [[$F$ est $C^1$ sur $\R$]] et [[$\forall x\in\R$, $F'(x)=\dfrac1{1+x^2}$]]`,
    },
    {
      id: 'fonction-integrale-deux-bornes-variables',
      ajoute: '2026-12-04',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Dériver une fonction définie par une intégrale à deux bornes variables',
      motsCles: ['théorème fondamental', 'primitive', 'bornes variables', 'G(x)=F(v(x))-F(u(x))', 'classe C1', 'composition', 'dérivée', 'fonction définie par une intégrale'],
      source: 'Cours, exercice 3',
      corps: String.raw`!! **Exercice 3 :** On considère $G:x\mapsto\displaystyle\int_x^{x^2}f(t)\,dt$ où $f:t\mapsto\dfrac{2\sqrt t}{\sqrt{9-t}}$
1) Déterminer $\mathcal D_f$, le domaine de définition de $f$.
2) Déterminer $\mathcal D_G$, le domaine de définition de $G$.
3) Montrer que $G$ est de classe $C^1$ sur $\mathcal D_G$ et expliciter $G'$.

3) D'après 2), $\mathcal D_G=[0,3[$ et, $\forall x\in[0,3[$, $G(x)=\displaystyle\int_x^{x^2}f(t)\,dt$
D'après 1), $f$ est continue sur $[0,9[$.
Donc, par théorème, on dispose d'une fonction $F$ telle que $F$ est une primitive de $f$ sur $[0,9[$.

Soit $x\in[0,3[$
Alors :
$$\begin{aligned}G(x)&=\int_x^{x^2}f(t)\,dt\\&\underset{(1)}{=}\Big[F(t)\Big]_{t=x}^{t=x^2}\\&=F(x^2)-F(x)\end{aligned}$$
$(1)$ : Par définition de l'intégrale d'une fonction continue sur un segment et comme $x\in[0,3[$, $(x,x^2)\in[0,9[^2$.
Donc : $\forall x\in[0,3[$, $G(x)=F(x^2)-F(x)$ $(*)$
De plus, $x\mapsto x^2$ est $C^1$ sur $\R$ car polynomiale a fortiori sur $[0,3[$ et $\forall x\in[0,3[$, $x^2\in[0,9[$.
Par ailleurs, $F$ est de classe $C^1$ sur $[0,9[$ en tant que primitive de $f$ continue sur $[0,9[$.
Donc, par composition, $x\mapsto F(x^2)$ est $C^1$ sur $[0,3[$
De plus, $F$ étant $C^1$ sur $[0,9[$, $F$ est $C^1$ sur $[0,3[$
Donc, d'après $(*)$, $G$ est de classe $C^1$ sur $[0,3[$ en tant que combinaison linéaire de deux telles fonctions.
Donc, $G$ est dérivable sur $[0,3[$ et :
$$\begin{aligned}&\forall x\in[0,3[,\\G'(x)&=2xF'(x^2)-F'(x)\\&=2xf(x^2)-f(x)\\&=2x\times\frac{2\sqrt{x^2}}{\sqrt{9-x^2}}-\frac{2\sqrt x}{\sqrt{9-x}}\\&\underset{(1)}{=}2x\frac{2x}{\sqrt{9-x^2}}-\frac{2\sqrt x}{\sqrt{9-x}}\\&=\frac{4x^2}{\sqrt{9-x^2}}-\frac{2\sqrt x}{\sqrt{9-x}}\end{aligned}$$
$(1)$ : $\forall x\in[0,3[$, $\sqrt{x^2}\underset{(1)}{=}|x|\underset{(2)}{=}x$
> $(1)$ : Par théorème
> $(2)$ : Car $[0,3[\,\subset\R_+$

Donc, [[$G$ est de classe $C^1$ sur $[0,3[$ et, $\forall x\in[0,3[$, $G'(x)=\dfrac{4x^2}{\sqrt{9-x^2}}-\dfrac{2\sqrt x}{\sqrt{9-x}}$]]`,
    },
    {
      id: 'inegalite-integrale-somme',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Établir une inégalité entre une intégrale et une somme',
      motsCles: ['somme', 'intégrale', 'sommation membre à membre', 'relation de Chasles généralisée', 'comparaison série-intégrale', 'Bertrand'],
      source: 'Cours, exercice 4',
      corps: String.raw`!! **Exercice 4 :** (Inspiré de **EML 1992 E**)
On considère la fonction de la variable réelle à valeurs réelles $f$ définie par :
$$f:t\mapsto\frac1{t\ln(t)}$$
2) Montrer que :
$$\begin{aligned}&\forall k\geqslant2,\ \frac1{(k+1)\ln(k+1)}\\&\leqslant\int_k^{k+1}\frac1{t\ln(t)}\,dt\leqslant\frac1{k\ln(k)}\end{aligned}$$
3) En déduire que :
$$\forall n\geqslant2,\ \int_2^{n+1}\frac1{t\ln(t)}\,dt\leqslant\sum_{k=2}^n\frac1{k\ln(k)}$$

3) Soit $n\geqslant2$.
Alors, $\ent2n\subset\llbracket2,+\infty\llbracket$
Donc, d'après 2) :
$$\begin{aligned}&\forall k\in\ent2n,\ \frac1{(k+1)\ln(k+1)}\\&\leqslant\int_k^{k+1}\frac1{t\ln(t)}\,dt\leqslant\frac1{k\ln(k)}\end{aligned}$$
Donc, __par sommation membre à membre des inégalités__
$$\begin{aligned}&\sum_{k=2}^n\frac1{(k+1)\ln(k+1)}\\&\leqslant\sum_{k=2}^n\int_k^{k+1}\frac1{t\ln(t)}\,dt\\&\leqslant\sum_{k=2}^n\frac1{k\ln(k)}\end{aligned}$$
Donc, en particulier :
$$\sum_{k=2}^n\int_k^{k+1}\frac1{t\ln(t)}\,dt\leqslant\sum_{k=2}^n\frac1{k\ln(k)}$$
Or, __d'après la relation de Chasles (généralisée)__
$$\sum_{k=2}^n\int_k^{k+1}\frac1{t\ln(t)}\,dt=\int_2^{n+1}\frac1{t\ln(t)}\,dt$$
Donc, [[$\displaystyle\int_2^{n+1}\frac1{t\ln(t)}\,dt\leqslant\sum_{k=2}^n\frac1{k\ln(k)}$, et ce pour tout $n\geqslant2$]]`,
    },
    {
      id: 'comparaison-serie-integrale',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Comparaison série-intégrale',
      motsCles: ['comparaison série-intégrale', 'nature d\'une série', 'divergente', 'série de Bertrand', 'théorème de comparaison', 'ln(ln(n))', '1/(k ln k)'],
      source: 'Cours, exercice 4',
      corps: String.raw`!! **Exercice 4 :** (Inspiré de **EML 1992 E**)
On considère la fonction de la variable réelle à valeurs réelles $f$ définie par :
$$f:t\mapsto\frac1{t\ln(t)}$$
3) En déduire que :
$$\forall n\geqslant2,\ \int_2^{n+1}\frac1{t\ln(t)}\,dt\leqslant\sum_{k=2}^n\frac1{k\ln(k)}$$
4) En déduire la nature de la série $\displaystyle\sum_{k\geqslant2}\frac1{k\ln(k)}$, appelée Série de Bertrand de paramètres $(1,1)$.

4) Soit $n\geqslant2$.
D'après 3), $\displaystyle\int_2^{n+1}\frac1{t\ln(t)}\,dt\leqslant\sum_{k=2}^n\frac1{k\ln(k)}$
Or :
$$\begin{aligned}&\int_2^{n+1}\frac1{t\ln(t)}\,dt\\&=\int_2^{n+1}\frac{1/t}{\ln(t)}\,dt\\&\underset{(1)}{=}\Big[\ln(\ln(t))\Big]_{t=2}^{t=n+1}\\&=\ln(\ln(n+1))-\ln(\ln(2))\end{aligned}$$
$(1)$ : $\forall t\in[2,n+1]$, $\ln(t)>0$
Ainsi,
$$\begin{aligned}&\ln(\ln(n+1))-\ln(\ln(2))\\&\leqslant\sum_{k=2}^n\frac1{k\ln(k)},\quad(*)\end{aligned}$$
et ce pour tout $n\geqslant2$.
Or, $\left\{\begin{array}{l}\displaystyle\lim_{n\to+\infty}(n+1)=+\infty\\\displaystyle\lim_{+\infty}\ln=+\infty\end{array}\right.$
Donc, par composition puis somme :
$$\begin{aligned}&\lim_{n\to+\infty}\big(\ln(\ln(n+1))-\ln(\ln(2))\big)\\&=+\infty\end{aligned}$$
Donc, d'après $(*)$ et __un théorème de comparaison dans le contexte des suites réelles__
$$\lim_{n\to+\infty}\sum_{k=2}^n\frac1{k\ln(k)}\text{ existe et vaut }+\infty.$$
Donc, $\displaystyle\lim_{n\to+\infty}\sum_{k=2}^n\frac1{k\ln(k)}$ existe et n'est pas finie.
Donc, [[la série $\displaystyle\sum_{k\geqslant2}\frac1{k\ln(k)}$ est divergente.]]`,
    },
    {
      id: 'convergence-integrale-impropre-definition',
      ajoute: '2026-12-13',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Montrer qu\'une intégrale impropre converge et donner sa valeur (par définition)',
      motsCles: ['intégrale impropre', 'converge', 'définition', 'limite', 'impropre qu\'en +∞', 'exp(-t)', 'existe, est finie'],
      source: 'Cours, exemple 13, 1)',
      corps: String.raw`1) Montrons que l'intégrale impropre $\displaystyle\int_0^{+\infty}\exp(-t)\,dt$ converge et donnons sa valeur.

||①||On a :
$$\left\{\begin{array}{l}t\mapsto-t\text{ est continue sur }[0,+\infty[\\\quad\underline{\text{à valeurs dans }\R}\\t\mapsto\exp(t)\text{ est continue sur }\R\end{array}\right.$$
Donc, par composition,
$$t\mapsto\exp(-t)\text{ est continue sur }[0,+\infty[.$$
Donc, l'intégrale $\displaystyle\int_0^{+\infty}\exp(-t)\,dt$ n'est impropre qu'en $+\infty$

||②||Soit $x\geqslant0$
Alors,
$$\begin{aligned}&\int_0^x\exp(-t)\,dt\\&=\Big[-\exp(-t)\Big]_{t=0}^{t=x}\\&=-\exp(-x)-(-\exp(0))\\&=-\exp(-x)+1\\&=1-\exp(-x)\end{aligned}$$
Donc, __$\forall x\geqslant0$__, $\displaystyle\int_0^x\exp(-t)\,dt=1-\exp(-x)$ $(\star)$

On a :
$$\left\{\begin{array}{l}\lim\limits_{x\to+\infty}(-x)=-\infty\\\lim\limits_{-\infty}\exp=0\end{array}\right.$$
Donc, par composition, puis produit puis somme,
$$\begin{aligned}\lim_{x\to+\infty}(1-\exp(-x))&=1+(-1)\times0\\&=1\end{aligned}$$
Donc, d'après $(\star)$
$\displaystyle\lim_{x\to+\infty}\int_0^x\exp(-t)\,dt$ existe, est finie et vaut $1$.
Donc, [[l'intégrale $\displaystyle\int_0^{+\infty}\exp(-t)\,dt$ converge de valeur $1$.]]`,
    },
    {
      id: 'positivite-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Positivité de l\'intégration généralisée',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'signe', 'positivité', 'Riemann', 'converge'],
      source: 'Cours, exemple 12',
      corps: String.raw`!! **Exemple 12 :** Déterminer le signe de l'intégrale impropre $\displaystyle\int_1^{+\infty}\frac3{t^3}\,dt$ après avoir justifié son caractère convergent.

$\displaystyle\int_1^{+\infty}\frac3{t^3}\,dt$ converge en tant qu'__intégrale de Riemann impropre en $+\infty$__ de paramètre $3$ et $3>1$, à une constante multiplicative près ($3$).

De plus,
$$\forall t\geqslant1,\ \begin{array}{l}3\geqslant0\\t^3>0\end{array}$$
Donc : $\displaystyle\forall t\geqslant1,\ \frac3{t^3}\geqslant0$

De plus, $\displaystyle\int_1^{+\infty}\frac3{t^3}\,dt$ converge.

Donc, __par propriété de positivité de l'intégration généralisée en $+\infty$__, $\displaystyle\int_1^{+\infty}\frac3{t^3}\,dt\geqslant0$

Donc, [[l'intégrale impropre en $+\infty$ $\displaystyle\int_1^{+\infty}\frac3{t^3}\,dt$ converge et sa valeur a un signe positif.]]`,
    },
    {
      id: 'ipp-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Utiliser l\'intégration par parties dans une intégrale impropre',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'intégration par parties', 'IPP', 'converge', 'valeur', 'te^{-t}', 'croissances comparées'],
      source: 'Cours, exemple 14',
      corps: String.raw`!! **Exemple 14 :** Montrer que l'intégrale $\displaystyle\int_0^{+\infty}t\exp(-t)\,dt$ converge et donner sa valeur.

Montrons que $\displaystyle\int_0^{+\infty}te^{-t}\,dt$ converge et calculons sa valeur.

$t\mapsto-t$ est continue sur $\R_+$ à valeurs dans $\R$
$t\mapsto e^t$ est continue sur $\R$
Donc, par composition, $t\mapsto e^{-t}$ est continue sur $\R_+$
Donc, par produit, $t\mapsto te^{-t}$ est continue sur $\R_+$.
Donc, $\displaystyle\int_0^{+\infty}te^{-t}\,dt$ n'est impropre qu'en $+\infty$.

Soit $x\geqslant0$.
Posons :
$$\forall t\in\R_+,\ \left\{\begin{array}{l}u(t)=-e^{-t}\\v(t)=t\end{array}\right.$$
Alors, $u$ et $v$ sont $C^1$ sur $\R_+$, a fortiori dérivables sur $\R_+$ et :
$$\forall t\in\R_+,\ \left\{\begin{array}{l}u'(t)=e^{-t}\\v'(t)=1\end{array}\right.$$
Donc, __d'après la formule d'intégration par parties__, $(*)$
$$\begin{aligned}&\int_0^xte^{-t}\,dt\\&=\int_0^xv(t)u'(t)\,dt\\&\underset{(*)}{=}\Big[-te^{-t}\Big]_{t=0}^{t=x}-\int_0^x1(-e^{-t})\,dt\\&=-xe^{-x}+\int_0^xe^{-t}\,dt\\&=-xe^{-x}+\Big[-e^{-t}\Big]_{t=0}^{t=x}\\&=-xe^{-x}+(-e^{-x}+1)\\&=-e^{-x}(x+1)+1\\&=1-e^{-x}-\frac x{e^x}\end{aligned}$$
Donc :
$$\begin{aligned}&\forall x\geqslant0,\\&\int_0^xte^{-t}\,dt=1-e^{-x}-\frac x{e^x}\quad(**)\end{aligned}$$
Or, $\left\{\begin{array}{l}\displaystyle\lim_{x\to+\infty}(-x)=-\infty\\\displaystyle\lim_{x\to-\infty}e^x=0\end{array}\right.$
Donc, par composition, $\displaystyle\lim_{x\to+\infty}e^{-x}=0$
De plus, par __croissances comparées__, $\displaystyle\lim_{x\to+\infty}\frac x{e^x}=0$.
Donc, par produit puis sommes,
$$\begin{aligned}&\lim_{x\to+\infty}1-e^{-x}-\frac x{e^x}\\&=1+(-1)\times0+(-1)\times0\\&=1+0+0\\&=1\end{aligned}$$
Donc, d'après $(**)$, $\displaystyle\lim_{x\to+\infty}\int_0^xte^{-t}\,dt$ existe, est finie et vaut $1$.

Donc, [[$\displaystyle\int_0^{+\infty}te^{-t}\,dt$ converge de valeur $1$.]]`,
    },
    {
      id: 'changement-variable-non-affine-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Changement de variable non affine dans une intégrale impropre',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'changement de variable', 'non affine', 'u = 1/t', 'converge', 'valeur'],
      source: 'Cours, exemple 15',
      corps: String.raw`!! **Exemple 15 :** Montrer que, pour tout $n\in\N$, l'intégrale $\displaystyle\int_1^{+\infty}\frac{(t-1)^n}{t^{n+2}}\,dt$ converge et donner sa valeur.
**Indication** : On pourra effectuer le changement de variable « $u=\dfrac1t$ ».

Soit $n\in\N$.
$t\mapsto(t-1)^n$ est continue sur $\R$ (car polynomiale), a fortiori sur $[1,+\infty[$.
$t\mapsto t^{n+2}$ est continue sur $\R$ (car polynomiale), a fortiori sur $[1,+\infty[$.

De plus,
$$\forall t\geqslant1,\ t^{n+2}\geqslant1^{n+2}$$
(conséquence de la croissance de $x\mapsto x^{n+2}$ sur $\R_+$ ($n+2\geqslant0$))

Donc :
$$\forall t\in[1,+\infty[,\ t^{n+2}\neq0$$
Donc,
> $\displaystyle t\mapsto\frac{(t-1)^n}{t^{n+2}}$ est continue sur $[1,+\infty[$ en tant que quotient de telles fonctions dont le dénominateur ne s'annule pas sur $[1,+\infty[$.

Donc, $\displaystyle\int_1^{+\infty}\frac{(t-1)^n}{t^{n+2}}\,dt$ n'est impropre qu'en $+\infty$.

Soit $x\geqslant1$.
Effectuons le __changement de variable non affine__ dans $\displaystyle\int_1^x\frac{(t-1)^n}{t^{n+2}}\,dt$ : « $u=\dfrac1t$ »
On a :
$$\begin{aligned}&\forall t\in[1,x],\ \forall u\in\left[\frac1x,1\right],\\&u=\frac1t\iff t=\frac1u\end{aligned}$$
De plus, $u\mapsto\dfrac1u$ est $C^1$ sur $\left[\dfrac1x,1\right]$ a fortiori dérivable sur $\left[\dfrac1x,1\right]$ de dérivée $u\mapsto-\dfrac1{u^2}$.
De plus, $u\mapsto1/u$ est strictement décroissante sur $[1/x,1]$.
Donc, d'après __le théorème de changement de variable__, $(*)$
$$\begin{aligned}&\int_1^x\frac{(t-1)^n}{t^{n+2}}\,dt\\&\underset{(*)}{=}\int_{1/1}^{1/x}\frac{\left(\frac1u-1\right)^n}{\left(\frac1u\right)^{n+2}}\left(-\frac1{u^2}\,du\right)\\&=\int_1^{1/x}\frac{\frac{(1-u)^n}{u^n}}{\frac1{u^{n+2}}}\left(-\frac1{u^2}\,du\right)\\&=\int_1^{1/x}\frac{(1-u)^n}{u^n}\,u^{n+2}\left(-\frac1{u^2}\,du\right)\\&\underset{(1)}{=}-\int_1^{1/x}(1-u)^n\,du\\&\underset{(2)}{=}\int_{1/x}^1(1-u)^n\,du\\&=\int_{1/x}^1-(-1)(1-u)^n\,du\\&\underset{(3)}{=}\left[-\frac{(1-u)^{n+1}}{n+1}\right]_{u=1/x}^{u=1}\\&=-\frac{(1-1)^{n+1}}{n+1}+\frac{\left(1-\frac1x\right)^{n+1}}{n+1}\\&\underset{(4)}{=}-\frac0{n+1}+\frac1{n+1}\times\left(1-\frac1x\right)^{n+1}\\&=\frac1{n+1}\times\left(1-\frac1x\right)^{n+1}\end{aligned}$$
$(1)$ : Par linéarité de l'intégration
$(2)$ : Par propriété de l'intégration
$(3)$ : Car $n\in\N$
$(4)$ : Comme $n\in\N$, $n+1\in\N^*$ et donc $0^{n+1}=0$

Donc,
$$\begin{aligned}&\forall x\geqslant1,\\&\int_1^x\frac{(t-1)^n}{t^{n+2}}\,dt\\&=\frac1{n+1}\times\left(1-\frac1x\right)^{n+1}\quad(*)\end{aligned}$$
Or, $\displaystyle\lim_{x\to+\infty}\frac1x=0$
Donc, par produit puis somme, $\displaystyle\lim_{x\to+\infty}\left(1-\frac1x\right)=1+(-1)\times0=1$
Or, $\displaystyle\lim_{x\to1}x^{n+1}\underset{(1)}{=}1^{n+1}=1$
> $(1)$ : Par continuité en $1$ de $x\mapsto x^{n+1}$.

Donc, par composition puis produit,
$$\begin{aligned}&\lim_{x\to+\infty}\frac1{n+1}\left(1-\frac1x\right)^{n+1}\\&=\frac1{n+1}\times1\\&=\frac1{n+1}\end{aligned}$$
Donc, d'après $(*)$, $\displaystyle\lim_{x\to+\infty}\int_1^x\frac{(t-1)^n}{t^{n+2}}\,dt$ existe, est finie, et vaut $\dfrac1{n+1}$.

Donc, [[$\displaystyle\int_1^{+\infty}\frac{(t-1)^n}{t^{n+2}}\,dt$ converge de valeur $\dfrac1{n+1}$, et ce pour tout $n\in\N$.]]`,
    },
    {
      id: 'changement-variable-affine-integrale-impropre',
      ajoute: '2026-12-11',
      modifie: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Changement de variable affine dans une intégrale impropre',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'changement de variable', 'affine', 'intégrale de Gauss', 'exp(-t²)', 'racine de pi', 'te^{-lambda t}', 'lambda'],
      source: 'Cours, exemples 16',
      corps: String.raw`!! **Exemples 16 :**
2) A l'aide de l'intégrale de Gauss, montrer que $\displaystyle\int_{-\infty}^{+\infty}\exp\left(-t^2\right)dt$ converge et préciser sa valeur.

1) Soit $\lambda>0$.
D'après ex 14), l'intégrale impropre en $+\infty$ $\displaystyle\int_0^{+\infty}te^{-t}\,dt$ converge de valeur $1$. $(*)$
Montrons alors que $\displaystyle\int_0^{+\infty}te^{-\lambda t}\,dt$ converge et précisons sa valeur.

Effectuons le changement de variable __affine__ « $u=\lambda t$ » au niveau de l'intégrale impropre en $+\infty$ $\displaystyle\int_0^{+\infty}te^{-\lambda t}\,dt$
On a :
> « $u=\lambda t$ »

Donc, « $t=\dfrac1\lambda\,u$ » et « $dt=\dfrac1\lambda\,du$ »

De plus,
> si « $t=0$ », alors « $u=\lambda\times0=0$ »
> si « $t\longrightarrow+\infty$ » alors « $u\longrightarrow+\infty$ » (car $\lambda>0$)

Donc, d'après $(*)$ et __le théorème de changement de variable affine__ (non constant) dans le cadre de l'intégration généralisée en $+\infty$,
$$\int_0^{+\infty}\frac1\lambda\,u\,e^{-u}\,\frac1\lambda\,du\text{ converge et}$$
$$\begin{aligned}&\int_0^{+\infty}te^{-\lambda t}\,dt\\&=\int_0^{+\infty}\frac1\lambda\,u\,e^{-u}\,\frac1\lambda\,du\end{aligned}$$
Donc, d'après $(*)$, $\displaystyle\int_0^{+\infty}u\,e^{-u}\,du$ converge de valeur $1$.

Donc, par linéarité de l'intégration généralisée en $+\infty$,
$$\begin{aligned}&\int_0^{+\infty}\frac1{\lambda^2}\,u\,e^{-u}\,du\text{ converge}\\&\text{de valeur }\frac1{\lambda^2}\times1\end{aligned}$$
Donc, $\displaystyle\int_0^{+\infty}\frac1{\lambda^2}\,u\,e^{-u}\,du$ converge de valeur $\dfrac1{\lambda^2}$.

Donc, d'après le caractère muet des variables d'intégration,
[[$\displaystyle\int_0^{+\infty}te^{-\lambda t}\,dt$ converge de valeur $1/\lambda^2$, et ce pour tout $\lambda>0$.]]

2) Par théorème (Intégrale de Gauss), $\displaystyle\int_{-\infty}^{+\infty}e^{-\frac{t^2}2}\,dt$ converge de valeur $\sqrt{2\pi}$ $(*)$

Effectuons le changement de variable __affine__ « $t=\sqrt2\,u$ » au niveau de l'intégrale impropre susmentionnée dont on sait qu'elle converge.

Alors, « $u=\dfrac1{\sqrt2}\,t$ » et « $dt=\sqrt2\,du$ »

De plus, si « $t\longrightarrow+\infty$ », alors « $u\longrightarrow+\infty$ »
comme $\dfrac1{\sqrt2}>0$ si « $t\longrightarrow-\infty$ », alors « $u\longrightarrow-\infty$ »

Donc, d'après $(*)$ et par théorème (changement de variable affine non constant dans le contexte de l'intégration généralisée en $-\infty$ et en $+\infty$),
$$\int_{-\infty}^{+\infty}e^{-\frac{(\sqrt2u)^2}2}\sqrt2\,du\text{ converge et}$$
$$\begin{aligned}&\int_{-\infty}^{+\infty}e^{-\frac{t^2}2}\,dt\\&=\int_{-\infty}^{+\infty}e^{-\frac{(\sqrt2u)^2}2}\sqrt2\,du\end{aligned}$$
Donc, __par linéarité de l'intégration généralisée__,
$$\begin{aligned}&\int_{-\infty}^{+\infty}\frac1{\sqrt2}\sqrt2\,e^{-u^2}\,du\text{ converge}\\&\text{de valeur }\frac1{\sqrt2}\sqrt{2\pi}\end{aligned}$$
Donc, $\displaystyle\int_{-\infty}^{+\infty}e^{-u^2}\,du$ converge de valeur $\sqrt\pi$

Donc, d'après le caractère muet des variables d'intégration,
[[$\displaystyle\int_{-\infty}^{+\infty}e^{-t^2}\,dt$ converge de valeur $\sqrt\pi$]]`,
    },
    {
      id: 'critere-comparaison-inegalite-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Critère de comparaison par inégalité dans une intégrale impropre',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'nature', 'critère de comparaison', 'inégalité', 'majoration', 'fonctions positives', 'Riemann', 'e^{-t}/t^2'],
      source: 'Cours, exemples 17',
      corps: String.raw`!! **Exemples 17 :**
1) Déterminer la nature de l'intégrale impropre (en $+\infty$) $\displaystyle\int_1^{+\infty}\frac{e^{-t}}{t^2}\,dt$.

1) $t\mapsto-t$ est continue sur $\R$ (car affine) à valeurs dans $\R$.
$t\mapsto e^t$ est continue sur $\R$
Donc, par composition, $t\mapsto e^{-t}$ est continue sur $\R$, a fortiori sur $[1,+\infty[$.
Donc, $t\mapsto t^2$ est continue sur $\R$ car polynomiale, a fortiori sur $[1,+\infty[$.
De plus, $\forall t\geqslant1,\ t^2\underset{(1)}{\geqslant}1>0$
> $(1)$ : Conséquence de la croissance de $t\mapsto t^2$ sur $\R^+$.

Donc :
$$\forall t\geqslant1,\ t^2\neq0.$$
Donc, $t\mapsto\dfrac{e^{-t}}{t^2}$ est continue sur $[1,+\infty[$ en tant que quotient de telles fonctions dont le dénominateur ne s'annule pas sur $[1,+\infty[$.
Donc, l'intégrale $\displaystyle\int_1^{+\infty}\frac{e^{-t}}{t^2}\,dt$ n'est impropre qu'en $+\infty$.

Soit $t\geqslant1$.
Alors, $t\geqslant0$
Donc, $-t\leqslant0$
Donc, par croissance de $\exp$ sur $\R$, $e^{-t}\leqslant e^0$
Or, $e^0=1$
Donc, $e^{-t}\leqslant1$
Or, $\dfrac1{t^2}\geqslant0$
Donc, $\dfrac{e^{-t}}{t^2}\leqslant\dfrac1{t^2}$
Or, $\left\{\begin{array}{l}e^{-t}\geqslant0\\t^2>0\end{array}\right.$
Donc, $\dfrac{e^{-t}}{t^2}\geqslant0$

Donc : $\displaystyle\forall t\geqslant1,\ 0\leqslant\frac{e^{-t}}{t^2}\leqslant\frac1{t^2}$

De plus, $\displaystyle\int_1^{+\infty}\frac1{t^2}\,dt$ converge en tant qu'__intégrale de Riemann impropre en $+\infty$ ($1>0$) de paramètre__ $2$ et $2>1$.

Donc, __d'après un critère de comparaison (par inégalité)__ dans le contexte de l'intégration généralisée en $+\infty$, de fonctions positives, [[$\displaystyle\int_1^{+\infty}\frac{e^{-t}}{t^2}\,dt$ converge]]`,
    },
    {
      id: 'critere-comparaison-negligeabilite-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Critère de comparaison par négligeabilité dans une intégrale impropre',
      motsCles: ['intégrale impropre', 'intégrale généralisée', 'nature', 'critère de comparaison', 'négligeabilité', 'petit o', 'o(1/t^2)', 'croissances comparées', 'fonctions positives', 'Riemann', 'exp(-racine t)'],
      source: 'Cours, exemples 18',
      corps: String.raw`!! **Remarque 37 :** Très souvent, on appliquera (i) avec $g:t\mapsto\dfrac1{t^\alpha}$ où $\alpha$ est un réel strictement plus grand que $1$ judicieusement choisi (« $\alpha=2$ » fonctionnera le plus souvent).
**Exemples 18 :** Montrer que $\displaystyle\int_0^{+\infty}\exp\left(-\sqrt t\right)dt$ est convergente.

Montrons que $\displaystyle\int_0^{+\infty}e^{-\sqrt t}\,dt$ est convergente.
$t\mapsto\sqrt t$ est continue sur $\R_+$ à valeurs dans $\R$.
Donc, $t\mapsto-\sqrt t$ est continue sur $\R_+$ à valeurs dans $\R$.
De plus, $\exp$ est continue sur $\R$.
Donc, par composition, $t\mapsto e^{-\sqrt t}$ est continue sur $\R_+$
Donc, $\displaystyle\int_0^{+\infty}e^{-\sqrt t}\,dt$ n'est impropre qu'en $+\infty$.

Montrons que :
$$e^{-\sqrt t}\underset{t\to+\infty}{=}o\left(\frac1{t^2}\right)$$
On a :
$$\begin{aligned}&\forall t\geqslant1,\ \frac1{t^2}\neq0\text{ et}\\&\frac{e^{-\sqrt t}}{\frac1{t^2}}=t^2e^{-\sqrt t}\\&=\frac{t^2}{e^{\sqrt t}}\\&\underset{(1)}{=}\frac{\left(\left(\sqrt t\right)^2\right)^2}{e^{\sqrt t}}\\&=\frac{\left(\sqrt t\right)^4}{e^{\sqrt t}}\end{aligned}$$
$(1)$ : Par propriété, $\forall t\geqslant0,\ \left(\sqrt t\right)^2=t$

Or, $\left\{\begin{array}{l}\displaystyle\lim_{t\to+\infty}\sqrt t=+\infty\\\displaystyle\lim_{t\to+\infty}\frac{t^4}{e^t}=0\text{ par croissances comparées }(4>0)\end{array}\right.$
Donc, par composition, $\displaystyle\lim_{t\to+\infty}\frac{\left(\sqrt t\right)^4}{e^{\sqrt t}}=0$
Donc, $\displaystyle\lim_{t\to+\infty}\frac{e^{-\sqrt t}}{\frac1{t^2}}=0$
Donc, par théorème, $\displaystyle e^{-\sqrt t}\underset{t\to+\infty}{=}o\left(\frac1{t^2}\right)$

De plus, $\displaystyle\int_1^{+\infty}\frac1{t^2}\,dt$ converge en tant qu'__intégrale de Riemann impropre en $+\infty$ ($1>0$) de paramètre__ $2$ et $2>1$.

De plus : $\forall t\geqslant1,\ \left\{\begin{array}{l}\dfrac1{t^2}\geqslant0\\e^{-\sqrt t}\geqslant0\end{array}\right.$

Donc, __d'après un critère de comparaison (par négligeabilité)__ dans le contexte de l'intégration généralisée en $+\infty$ de fonctions positives,
$$\int_1^{+\infty}e^{-\sqrt t}\,dt\text{ converge.}$$
Or, $t\mapsto e^{-\sqrt t}$ est continue sur $[0,+\infty[$

Donc, [[$\displaystyle\int_0^{+\infty}e^{-\sqrt t}\,dt$ converge]]`,
    },
    {
      id: 'imparite-integrale-impropre',
      ajoute: '2026-12-11',
      domaine: 'analyse',
      chapitre: 'Intégration',
      titre: 'Exploiter la parité ou l\'imparité de l\'intégrande d\'une intégrale impropre',
      motsCles: ['intégrale impropre', 'doublement impropre', 'intégrale généralisée', 'parité', 'imparité', 'impaire', 'centrée en 0', 'critère de comparaison', 'équivalence', 'Riemann', 'valeur 0'],
      source: 'Cours, exercice 5',
      corps: String.raw`!! **Exercice 5 :** Montrer que l'intégrale doublement impropre $\displaystyle\int_{-\infty}^{+\infty}\frac t{t^8+t^4+1}\,dt$ est une intégrale convergente dont on donnera la valeur.

$t\mapsto t^8+t^4+1$ et $t\mapsto t$ sont continues sur $\R$ car polynomiales.
Or, $\forall t\in\R,\ t^8+t^4+1\geqslant1>0$
Donc, $\forall t\in\R,\ t^8+t^4+1\neq0$
Donc, $t\mapsto\dfrac t{t^8+t^4+1}$ est continue sur $\R$ en tant que quotient de deux telles fonctions dont le dénominateur ne s'annule pas sur $\R$.
Donc, l'intégrale $\displaystyle\int_{-\infty}^{+\infty}\frac t{t^8+t^4+1}\,dt$ est doublement impropre en $-\infty$ et $+\infty$.

$t\mapsto\dfrac t{t^8+t^4+1}$ a pour domaine de définition $\R$ et $\R$ est une partie de $\R$ centrée en $0$.

De plus :
$$\begin{aligned}&\forall t\in\R,\ \frac{-t}{(-t)^8+(-t)^4+1}\\&\underset{(1)}{=}\frac{-t}{t^8+t^4+1}\\&=-\frac t{t^8+t^4+1}\end{aligned}$$
$(1)$ : Par parité de $t\mapsto t^8$ et $t\mapsto t^4$ induite par la parité des entiers $8$ et $4$.

Donc : $\begin{array}{rcl}\R&\to&\R\\t&\mapsto&\dfrac t{t^8+t^4+1}\end{array}$ est impaire (A).

Montrons que : $\displaystyle\int_0^{+\infty}\frac t{t^8+t^4+1}\,dt$ (qui n'est impropre qu'en $+\infty$) converge.

$t\mapsto t^8+t^4+1$ est polynomiale de monôme dominant $t^8$.
Donc, par théorème, $t^8+t^4+1\underset{t\to+\infty}{\sim}t^8$
Donc, par passage à l'inverse ($\forall t\geqslant1,\ t^8+t^4+1\neq0$), $\dfrac1{t^8+t^4+1}\underset{t\to+\infty}{\sim}\dfrac1{t^8}$
Donc, par produit, $\dfrac t{t^8+t^4+1}\underset{t\to+\infty}{\sim}\dfrac t{t^8}$
Or, $\forall t\geqslant1,\ \dfrac t{t^8}=\dfrac1{t^7}$
Donc, $\dfrac t{1+t^8+t^4}\underset{t\to+\infty}{\sim}\dfrac1{t^7}$

De plus : $\forall t\geqslant1,\ \left\{\begin{array}{l}\dfrac t{t^8+t^4+1}\geqslant0\\\dfrac1{t^7}\geqslant0\end{array}\right.$

Par ailleurs, $\displaystyle\int_1^{+\infty}\frac1{t^7}$ converge en tant qu'__intégrale de Riemann impropre en $+\infty$ ($1>0$) de paramètre__ $7$ et $7>1$

Donc, __d'après un critère de comparaison (par équivalence) dans le contexte de l'intégration généralisée__ en $+\infty$ de fonctions positives,
$$\int_1^{+\infty}\frac t{t^8+t^4+1}\,dt\text{ converge.}$$
De plus, $t\mapsto\dfrac t{t^8+t^4+1}$ est continue sur $\R$.
Donc, $\displaystyle\int_0^{+\infty}\frac t{t^8+t^4+1}\,dt$ converge (B)

Donc, d'après (A) et (B), par théorème, [[$\displaystyle\int_{-\infty}^{+\infty}\frac t{t^8+t^4+1}\,dt$ converge de valeur $0$.]]`,
    },
    {
      id: 'equation-differentielle-ordre-2',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Équations différentielles',
      titre: 'Résoudre une équation différentielle linéaire homogène du second ordre',
      motsCles: ['équation caractéristique', 'second ordre', 'coefficients constants', 'ensemble-solution'],
      source: 'DS n° 1, question 1) (d)',
      corps: String.raw`L'équation $y''-a^2y=0$ sur $\R_+^*$ est une équation différentielle linéaire homogène du second ordre à coefficients constants sur $\R_+^*$, écrite sous forme normalisée, que l'on notera $(E)$.
L'équation caractéristique $(E_c)$ associée à l'équation différentielle $(E)$ est l'équation du second degré d'inconnue $x\in\R$ :
$$(E_c):x^2-a^2=0$$
Or :
$$\begin{aligned}\forall x\in\R,\ x^2-a^2=0&\Longleftrightarrow(x-a)(x+a)=0\\&\underset{(1)}{\Longleftrightarrow}x-a=0\text{ ou }x+a=0\\&\Longleftrightarrow x=a\text{ ou }x=-a\end{aligned}$$
$(1)$ : d'après la règle du produit nul dans $\R$
Or, $a>0$.
Donc, $-a<0<a$.
Donc, $a\neq-a$.
Ainsi, $(E_c)$ possède deux solutions réelles distinctes : $a$ et $-a$.
Donc, par théorème, l'ensemble-solution de l'équation différentielle $(E)$ est :
[[$$\left\{\begin{array}{rcl}\R_+^*&\longrightarrow&\R\\x&\longmapsto&\lambda e^{ax}+\mu e^{-ax}\end{array},\ (\lambda,\mu)\in\R^2\right\}$$]]`,
    },
    {
      id: 'recurrence-suite-bien-definie-encadree',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: 'Montrer par récurrence qu\'une suite existe et reste dans un intervalle',
      motsCles: ['récurrence', 'suite récurrente', 'existe', 'encadrement', 'bijection'],
      source: 'DS n° 1, question 14)',
      corps: String.raw`Notons, pour tout $n\in\N$, $P_n$ : « $u_n$ existe et $u_n\in\,]0,1[$ ».
Montrons que, pour tout $n\in\N$, $P_n$ est vraie en raisonnant par récurrence.

!! • Initialisation :

Montrons $P_0$.
Par hypothèse, $u_0$ existe et $u_0=\mu$.
Or, $\mu\in\,]0,1[$, par hypothèse.
Donc, $u_0$ existe et $u_0\in\,]0,1[$.
Donc, $P_0$ est vraie.

!! • Hérédité :

Soit $n\in\N$.
On suppose $P_n$ est vraie.
Alors, $u_n$ existe et $u_n\in\,]0,1[$.
Ainsi, $0<u_n<1$.
Or, d'après 12) (a), $g$ est strictement croissante sur $\R$.
Donc, en particulier, le réel $g(u_n)$ existe et :
$$g(0)<g(u_n)<g(1)$$
Or, $g(0)=0$ et $g(u_n)=u_{n+1}$.
Donc, $u_{n+1}$ existe et :
$$0<u_{n+1}<g(1)$$
Or, d'après 12) (a), $g$ réalise une bijection de $\R$ sur $]-1,1[$.
Donc, en particulier, $g(1)\in\,]-1,1[$.
Donc, en particulier, $g(1)<1$.
Donc, par transitivité de « $<$ » :
$$0<u_{n+1}<1$$
Ainsi, $u_{n+1}$ existe et $u_{n+1}\in\,]0,1[$.
Donc, $P_{n+1}$ est vraie.

!! • Conclusion :

En vertu du principe de récurrence, $P_n$ est vraie pour tout $n\in\N$.
Ainsi, [[pour tout $n\in\N$, $u_n$ existe et $u_n\in\,]0,1[$.]]`,
    },
    {
      id: 'variations-suite-signe-g-moins-x',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: 'Déduire les variations d\'une suite récurrente du signe de $g(x)-x$',
      motsCles: ['décroissante', 'monotonie', 'suite récurrente'],
      source: 'DS n° 1, question 15) (c)',
      corps: String.raw`D'après 15) (b) :
$$\forall x\in\R_+,\ g(x)\leqslant x$$
Or, d'après 14), $\forall n\in\N$, $u_n\in\,]0,1[$ et $]0,1[\,\subset\R_+$.
Donc :
$$\forall n\in\N,\ g(u_n)\leqslant u_n$$
Or, $\forall n\in\N$, $g(u_n)=u_{n+1}$.
Donc :
$$\forall n\in\N,\ u_{n+1}\leqslant u_n$$
Donc, [[$(u_n)_{n\in\N}$ est décroissante.]]`,
    },
    {
      id: 'convergence-limite-monotone-point-fixe',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Suites',
      titre: 'Montrer qu\'une suite récurrente converge et déterminer sa limite',
      motsCles: ['limite monotone', 'minorée', 'décroissante', 'unicité de la limite', 'point fixe', 'continuité', 'décalage d\'indice'],
      source: 'DS n° 1, question 16)',
      corps: String.raw`D'après 14), $\forall n\in\N$, $u_n\in\,]0,1[$.
Donc, en particulier, $(u_n)_{n\in\N}$ est minorée (par $0$).
De plus, d'après 15) (c), $(u_n)_{n\in\N}$ est décroissante.
Décroissante et minorée, la suite réelle $(u_n)_{n\in\N}$ est convergente, en vertu d'un théorème de limite monotone (dans le contexte des suites réelles).
Ainsi, on dispose de $\ell\in\R$ tel que $\lim\limits_{n\to+\infty}u_n=\ell$.
Donc, par théorème (« décalage d'indice »), $\lim\limits_{n\to+\infty}u_{n+1}=\ell$.
De plus, $g$ est dérivable sur $\R$, d'après 11).
Or, $\ell\in\R$.
Donc, en particulier, $g$ est continue en $\ell$.
Donc, par théorème, $\lim\limits_{n\to+\infty}g(u_n)=g(\ell)$.
De plus :
$$\forall n\in\N,\ u_{n+1}=g(u_n)$$
Donc, par unicité de la limite :
$$\ell=g(\ell)$$
De plus, comme $(u_n)_{n\in\N}$ est minorée par $0$ et convergente de limite $\ell$ et, comme la suite nulle converge de limite $0$, nous avons, par prolongement des inégalités à la limite :
$$\ell\geqslant0$$
Donc, $\ell\in\R_+$.
Donc, comme $\ell=g(\ell)$, nous avons, d'après 15) (b), $\ell=0$.
Ainsi, [[$(u_n)_{n\in\N}$ converge de limite nulle.]]`,
    },
    {
      id: 'nature-serie-comparaison-inegalite',
      ajoute: '2026-11-09',
      domaine: 'analyse',
      chapitre: 'Séries',
      titre: 'Déterminer la nature d\'une série par comparaison (inégalité)',
      motsCles: ['critère de comparaison', 'inégalité', 'termes positifs', 'divergence'],
      source: 'DS n° 2, question 10) (b)',
      corps: String.raw`D'après 10) (a), on dispose de $n_0\in\N$ tel que : $\forall n\geqslant n_0$, $\dfrac{1}{n\ln(n)}\leqslant2(1-u_n)$.
Or, $2>0$.
Donc :
$$\forall n\geqslant n_0,\ \frac{1}{2}\,\frac{1}{n\ln(n)}\leqslant(1-u_n)$$
D'après 9) (b), la série $\sum\limits_{n\geqslant2}\dfrac{1}{n\ln(n)}$ diverge.
De plus, $\dfrac{1}{2}\neq0$.
Donc, par théorème, la série $\sum\limits_{n\geqslant2}\dfrac{1}{2}\,\dfrac{1}{n\ln(n)}$ diverge.
De plus, $\forall n\geqslant2$, $\dfrac{1}{2}\,\dfrac{1}{n\ln(n)}\geqslant0$.
Donc, d'après un critère de comparaison (par inégalité) dans le contexte des séries à termes positifs, [[la série $\sum\limits_{n\geqslant1}(1-u_n)$ diverge.]]`,
    },
    {
      id: 'evenement-probabilite-independance',
      ajoute: '2026-11-09',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: 'Expliciter un événement puis calculer sa probabilité par indépendance',
      motsCles: ['événement', 'indépendance', 'équiprobabilité', 'Pile', 'mutuelle indépendance'],
      source: 'DS n° 2, question 1)',
      corps: String.raw`• L'événement $[X=2]$ est réalisé
si et seulement si on obtient pour la première fois deux Pile consécutifs au 2ème lancer
si et seulement si les événements $P_1$ et $P_2$ sont réalisés
Ainsi, [[$[X=2]=P_1\cap P_2$.]]
Ainsi :
$$\begin{aligned}a_2&=\P(X=2)\\&=\P(P_1\cap P_2)\\&=\P(P_1)\P(P_2)\quad(1)\\&=\frac{1}{2}\,\frac{1}{2}\quad(2)\\&=\frac{1}{4}\end{aligned}$$
$(1)$ : __par indépendance__ de $P_1$ et de $P_2$ (induite par la mutuelle indépendance des événements de la suite $(P_n)_{n\geqslant1}$ (acquise d'après l'énoncé))
$(2)$ : __par équiprobabilité__ aux deux premiers lancers (la pièce utilisée est équilibrée, d'après l'énoncé).

Ainsi, [[$a_2=\dfrac{1}{4}$]]`,
    },
    {
      id: 'evenement-union-incompatibles',
      ajoute: '2026-11-09',
      domaine: 'probabilites',
      chapitre: 'Espaces probabilisés',
      titre: 'Décomposer un événement en union d\'événements incompatibles',
      motsCles: ['incompatibilité', 'additivité', 'union', 'événement'],
      source: 'DS n° 2, question 2)',
      corps: String.raw`Soit $n\geqslant2$.
L'événement $U_n$ est réalisé
si et seulement si au cours des $n$ premiers lancers, on obtient au moins une fois la succession de deux Pile consécutifs
si et seulement si il existe $k\in\llbracket2,n\rrbracket$ tel que $[X=k]$ est réalisé
Ainsi,
$$U_n=\bigcup_{k=2}^{n}[X=k]$$
Donc, par incompatibilité deux à deux des événements $[X=k]$ ($k\in\llbracket2,n\rrbracket$) ($X$ ne pouvant pas prendre simultanément deux valeurs différentes) et par additivité de $\P$, nous avons :
$$\P(U_n)=\sum_{k=2}^{n}\P(X=k)$$
Or :
$$\forall k\geqslant2,\ a_k=\P(X=k)\ \text{ et }\ u_n=\P(U_n)$$
Donc, [[$u_n=\displaystyle\sum_{k=2}^{n}a_k$, et ce pour tout $n\geqslant2$.]]`,
    },
    {
      id: 'existence-esperance-limite-monotone',
      ajoute: '2026-11-09',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Montrer qu\'une variable aléatoire admet une espérance',
      motsCles: ['espérance', 'convergence absolue', 'limite monotone', 'sommes partielles'],
      source: 'DS n° 2, question 11)',
      corps: String.raw`$X$ admet une espérance
si et seulement si la série $\sum\limits_{k\geqslant2}kP(X=k)$ converge absolument
si et seulement si la série $\sum\limits_{k\geqslant2}kP(X=k)$ converge $(1)$
si et seulement si $(S_n)_{n\geqslant2}$ converge $(2)$

$(1)$ : par positivité du terme général ($\forall k\geqslant2$, $kP(X=k)\geqslant0$)
$(2)$ : par définition de $(S_n)_{n\geqslant2}$ et de la convergence d'une série

Or, d'après 10), la suite réelle $(S_n)_{n\geqslant2}$ est croissante et majorée.
Donc, en vertu d'un théorème de limite monotone (dans le contexte des suites réelles), $(S_n)_{n\geqslant2}$ converge.
Donc, en vertu des équivalences précédentes, [[$X$ admet une espérance.]]`,
    },
    {
      id: 'loi-binomiale-nombre-de-pile',
      ajoute: '2026-11-11',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Montrer qu\'un nombre de succès suit une loi binomiale',
      motsCles: ['loi binomiale', 'nombre de Pile', 'parties à k éléments', 'incompatibilité', 'indépendance', 'coefficient binomial', 'Proposition 82'],
      source: 'Cours, Proposition 82',
      corps: String.raw`!! **Proposition 82 - Exemple de référence**
Soit $n\in\N^*$ et $p\in[0,1]$.
On considère l'expérience aléatoire consistant à lancer $n$ fois une pièce de monnaie amenant Pile à chaque lancer avec la probabilité $p$.
On se place dans un espace probabilisé $(\Omega,\mathcal{T},\P)$ adéquat modélisant la présente expérience aléatoire.
On note $X$ la variable aléatoire égale au nombre de Pile obtenus.
Alors : $X\hookrightarrow\mathcal{B}(n,p)$.

Démonstration :
Notons, pour tout $i\in\llbracket1,n\rrbracket$, $P_i$ : « Obtenir Pile au $i$ème lancer. »
« Dans le pire des cas », les $n$ lancers amènent Face et $X$ prend alors la valeur $0$.
« Dans le meilleur des cas », les $n$ lancers amènent Pile et $X$ prend alors la valeur $n$.
Les cas intermédiaires étant possibles, $X(\Omega)=\llbracket0,n\rrbracket$.

Soit $k\in X(\Omega)$
Alors :
l'événement $[X=k]$ est réalisé
si et seulement si les $n$ lancers amènent très exactement $k$ Pile
si et seulement si il existe une partie $I$ de $\llbracket1,n\rrbracket$ comportant $k$ éléments telle que, pour tout $i\in I$, $P_i$ est réalisé et pour tout $j\in\llbracket1,n\rrbracket\setminus I$, $\overline{P_j}$ est réalisé.
Notons $\mathcal{P}_k(\llbracket1,n\rrbracket)$ l'ensemble des parties de $\llbracket1,n\rrbracket$ comportant $k$ éléments.
Ainsi :
$$[X=k]=\bigcup_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}\left[\left(\bigcap_{i\in I}P_i\right)\cap\left(\bigcap_{j\in\llbracket1,n\rrbracket\setminus I}\overline{P_j}\right)\right]$$
Or, les événements $\left(\displaystyle\bigcap_{i\in I}P_i\right)\cap\left(\displaystyle\bigcap_{j\in\llbracket1,n\rrbracket\setminus I}\overline{P_j}\right)$ ($I\in\mathcal{P}_k(\llbracket1,n\rrbracket)$) sont deux à deux incompatibles.
Donc, __par incompatibilité__ et propriété d'additivité de $\P$ :
$$\P(X=k)=\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}\P\left(\left(\bigcap_{i\in I}P_i\right)\cap\left(\bigcap_{j\in\llbracket1,n\rrbracket\setminus I}\overline{P_j}\right)\right)$$
Donc, __par indépendance (mutuelle) des événements $P_i$ ($i\in\N^*$)__ induite par l'indépendance des lancers, nous avons :
$$\P(X=k)=\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}\prod_{i\in I}\P(P_i)\prod_{j\in\llbracket1,n\rrbracket\setminus I}\P(\overline{P_j})$$
Or, par hypothèse, la pièce amène Pile à chaque lancer avec la probabilité $p$, et donc Face avec la probabilité $1-p$, nous avons :
$$\P(X=k)=\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}\prod_{i\in I}p\prod_{j\in\llbracket1,n\rrbracket\setminus I}(1-p)$$

Ainsi,
$$\begin{aligned}\P(X=k)&=\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}p^{\operatorname{card}(I)}(1-p)^{\operatorname{card}(\llbracket1,n\rrbracket\setminus I)}\\&=\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}p^k(1-p)^{n-k}\\&=p^k(1-p)^{n-k}\sum_{I\in\mathcal{P}_k(\llbracket1,n\rrbracket)}1\qquad(1)\\&=p^k(1-p)^{n-k}\operatorname{card}\left(\mathcal{P}_k(\llbracket1,n\rrbracket)\right)\\&=p^k(1-p)^{n-k}\binom{n}{k}\qquad(2)\\&=\binom{n}{k}p^k(1-p)^{n-k}\end{aligned}$$
$(1)$ : par linéarité de $\sum$
$(2)$ : par définition même des coefficients binomiaux, il y a très exactement $\dbinom{n}{k}$ parties de $\llbracket1,n\rrbracket$ comportant $k$ éléments.

En vertu de qui précède, [[$X\hookrightarrow\mathcal{B}(n,p)$]]`,
    },
    {
      id: 'loi-geometrique-rang-premier-pile',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Montrer que le rang du premier succès suit une loi géométrique',
      motsCles: ['loi géométrique', 'rang du premier Pile', 'premier succès', 'indépendance', 'disjonction des cas', 'Proposition 84'],
      source: 'Cours, Proposition 84',
      corps: String.raw`!! **Proposition 84 - Exemple de référence**
Soit $p\in\,]0,1[$.
On considère l'expérience aléatoire consistant à lancer indéfiniment une même pièce de monnaie amenant Pile à chaque lancer avec la probabilité $p$.
On se place dans un espace probabilisé $(\Omega,\mathcal{T},\P)$ adéquat modélisant la présente expérience aléatoire.
On note $X$ la variable aléatoire égale, sous réserve d'existence, au numéro du lancer où l'on a obtenu Pile pour la première fois (ie égale au rang du premier Pile).
Alors : $X\hookrightarrow\mathcal{G}(p)$

Démonstration :
Notons, pour tout $i\in\N^*$, $P_i$ : « Obtenir Pile au $i$ème lancer ».
Dans « le meilleur des cas », on obtient Pile au premier lancer, et $X$ prend alors la valeur $1$.
De plus, le premier Pile peut potentiellement arriver après un nombre arbitrairement grand de lancers, et donc $X$ prend prendre des valeurs entières arbitrairement grandes. De plus, tout entier naturel non nul est une valeur que peut prendre $X$.
Enfin, l'événement « Ne jamais obtenir Pile » est quasi-impossible (cf exemple du cour).
Ainsi, on en déduit que $X(\Omega)=\N^*$ (on a négligé l'événement « Ne jamais obtenir Pile »).

Soit $k\in\N^*$.
__Raisonnons par disjonction des cas :__

> • **1er cas** : $k=1$
Alors, l'événement $[X=k]$ est réalisé si et seulement si le premier lancer amène Pile.
Ainsi,
$$[X=k]=P_1$$
Or, la pièce amène Pile à chaque lancer avec la probabilité $p$.
Donc, $\P(X=k)=\P(P_1)=p$

> • **2ème cas** : $k\geqslant2$
Alors :
l'événement $[X=k]$ est réalisé
si et seulement si les $k-1$ premiers lancers amènent Face et le $k$ème lancer amène Pile
si et seulement si, pour tout $i\in\llbracket1,k-1\rrbracket$, $P_i$ n'est pas réalisé et $P_k$ est réalisé
Ainsi :
$$[X=k]=\bigcap_{i=1}^{k-1}\overline{P_i}\cap P_k$$
Donc, __par indépendance (mutuelle) des événement $P_i$ ($i\in\N^*$)__ induite par l'indépendance des lancers, nous avons :
$$\P(X=k)=\prod_{i=1}^{k-1}\P(\overline{P_i})\P(P_k)=(1-p)^{k-1}p$$

Or, si $k=1$, $(1-p)^{k-1}p=(1-p)^{1-1}p=p$.
Ainsi, « les deux cas se rejoignent ».
Donc,
$$\forall k\in\N^*,\ \P(X=k)=(1-p)^{k-1}p\ \text{ et }\ X(\Omega)=\N^*$$
Donc, par définition, [[$X\hookrightarrow\mathcal{G}(p)$]]`,
    },
    {
      id: 'methodes-loi-variable-discrete',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Déterminer la loi d\'une variable aléatoire discrète : trois méthodes',
      motsCles: ['méthode', 'loi', 'calcul naïf', 'loi usuelle', 'Proposition 46', 'X(Ω)', 'minimum', 'maximum'],
      source: 'Cours, Méthode (abrégée)',
      corps: String.raw`!! **Méthode 1 : calcul naïf**
a) On détermine l'ensemble-image $X(\Omega)$ : cas « extrêmes » et « intermédiaires » ; parfois par double inclusion.
b) Pour tout $x$ dans $X(\Omega)$, on écrit $[X=x]$ comme intersection/union/complémentaire d'événements auxiliaires, __puis__ on calcule $\P(X=x)$ : arguments d'incompatibilité, d'indépendance et d'équiprobabilité.

!! **Méthode 2 : loi usuelle**
a) On identifie la loi usuelle reconnue et on justifie que $X$ suit cette loi (modèle de rédaction spécifique).
b) Par définition de la loi identifiée, on en déduit immédiatement $X(\Omega)$ et $\P(X=k)$ : rien à prouver.

!! **Méthode 3 : Proposition 46**
On calcule pour tout $k$ $\P(X\leqslant k)$ ou $\P(X>k)$, puis on en déduit $\P(X=k)$ pour tout $k\in X(\Omega)$.
Pour le min ou le max d'une famille finie de variables aléatoires indépendantes de même loi connue.`,
    },
    {
      id: 'memo-lois-usuelles-discretes',
      ajoute: '2026-11-21',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Mémo : lois usuelles discrètes',
      motsCles: ['mémo', 'lois usuelles', 'uniforme', 'Bernoulli', 'binomiale', 'géométrique', 'Poisson', 'espérance', 'variance', 'ensemble image', 'support'],
      corps: String.raw`!! **Uniforme $\mathcal{U}(\ent{a}{b})$**

$X(\Omega)=\ent{a}{b}$
$\forall k\in\ent{a}{b},\ \P(X=k)=\dfrac{1}{b-a+1}$
$E(X)=\dfrac{a+b}{2}$
$V(X)=\dfrac{(b-a+1)^2-1}{12}$

Cas $\mathcal{U}(\ent{1}{n})$ : $E(X)=\dfrac{n+1}{2}$ et $V(X)=\dfrac{n^2-1}{12}$.

!! **Bernoulli $\mathcal{B}(p)$**

$X(\Omega)=\{0,1\}$
$\P(X=1)=p$ et $\P(X=0)=1-p$
$E(X)=p$
$V(X)=p(1-p)$

!! **Binomiale $\mathcal{B}(n,p)$**

$X(\Omega)=\ent{0}{n}$
$\forall k\in\ent{0}{n},\ \P(X=k)=\dbinom{n}{k}p^k(1-p)^{n-k}$
$E(X)=np$
$V(X)=np(1-p)$

!! **Géométrique $\mathcal{G}(p)$**, $p\in\,]0,1[$

$X(\Omega)=\N^*$
$\forall k\in\N^*,\ \P(X=k)=p(1-p)^{k-1}$
$E(X)=\dfrac{1}{p}$
$V(X)=\dfrac{1-p}{p^2}$

!! **Poisson $\mathcal{P}(\lambda)$**, $\lambda>0$

$X(\Omega)=\N$
$\forall k\in\N,\ \P(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!}$
$E(X)=\lambda$
$V(X)=\lambda$`,
    },
    {
      id: 'suite-loi-probabilite-discrete',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Montrer qu\'une suite définit une loi de probabilité discrète',
      motsCles: ['loi de probabilité discrète', 'positivité', 'somme égale à 1', 'télescopage', 'série', 'existence d\'une variable aléatoire', 'Exercice 14'],
      source: 'Exercice 14',
      corps: String.raw`!! **Exercice 14 :** Montrer que la suite réelle $(u_n)_{n\in\N^*}$ définie par :
$$\forall n\in\N^*,\ u_n=\frac{1}{n}-\frac{1}{n+1}$$
définit une loi de probabilité discrète.

Montrons que la suite $(u_n)_{n\in\N^*}$ définit une loi de probabilité discrète.
$\odot$ On a :
$$\forall n\in\N^*,\ u_n=\frac{1}{n}-\frac{1}{n+1}.$$
Soit $n\in\N^*$.
Alors : $0\leqslant n\leqslant n+1$
Donc, par décroissance de $x\mapsto\dfrac{1}{x}$ sur $\R_+^*$, $\dfrac{1}{n+1}\leqslant\dfrac{1}{n}$
Donc, $\dfrac{1}{n}-\dfrac{1}{n+1}\geqslant0$
Donc, __$u_n\geqslant0$, et ce pour tout $n\in\N^*$.__

$\odot$ Montrons que $\sum\limits_{n\geqslant1}u_n$ converge et $\sum\limits_{n=1}^{+\infty}u_n=1$.
On a : $\forall N\in\N^*$,
$$\begin{aligned}\sum_{n=1}^{N}u_n&=\sum_{n=1}^{N}\left(\frac{1}{n}-\frac{1}{n+1}\right)\\&\underset{(1)}{=}\frac{1}{1}-\frac{1}{N+1}\\&=1-\frac{1}{N+1}\end{aligned}$$
$(1)$ : Par télescopage additif.
Or, $\lim\limits_{N\to+\infty}(N+1)=+\infty$
Donc, par passage à l'inverse, puis produit, puis somme, $\lim\limits_{N\to+\infty}\left(1-\dfrac{1}{N+1}\right)=1$
Donc, $\lim\limits_{N\to+\infty}\sum\limits_{n=1}^{N}u_n$ existe, est finie et vaut $1$.
Donc, la série $\sum\limits_{n\geqslant1}u_n$ converge et $\sum\limits_{n=1}^{+\infty}u_n=1$

Donc, en vertu des deux points $\odot$ précédents, [[la suite réelle $(u_n)_{n\in\N^*}$ définit une loi de probabilité discrète (non finie)]]

Donc, par théorème, il existe un espace probabilisé $(\Omega,\mathcal{T},\P)$ et une VAD $X$ définie sur $(\Omega,\mathcal{T},\P)$ tels que : • $X(\Omega)=\N^*$.
• $\forall n\in\N^*$, $\P([X=n])=u_n$`,
    },
    {
      id: 'loi-calcul-naif-probabilites-composees',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi par calcul naïf : double inclusion et probabilités composées',
      motsCles: ['calcul naïf', 'X(Ω)', 'double inclusion', 'disjonction des cas', 'probabilités composées', 'tirages sans remise', 'incompatibilité', 'équiprobabilité', 'Exercice 15'],
      source: 'Exercice 15',
      corps: String.raw`!! **Exercice 15 :** Soit $n\geqslant2$. Soit $b\geqslant2$.
On effectue deux tirages successifs sans remise dans une urne comportant $n$ boules noires et $b$ boules blanches.
On note $X$ la variable aléatoire égale au nombre de boules blanches obtenues.
Déterminer la loi de $X$.

On suppose que l'on dispose d'un espace probabilisé $(\Omega,\mathcal{T},\P)$ modélisant la présente expérience aléatoire.
Déterminons la loi de $X$.

> $\odot$ Déterminons $X(\Omega)$.
* Le nombre de boules blanches obtenues est un entier naturel qui ne peut excéder strictement le nombre de tirages effectués, à savoir 2.
Donc, $X(\Omega)\subset\llbracket0;2\rrbracket$
*
$\triangleright$ Si chacun des deux tirages amène une boule noire (ce qui est possible d'après le protocole $(n\geqslant2)$), alors $X$ prend la valeur $0$.
$\triangleright$ Si le premier tirage amène une boule noire et le 2ème tirage amène une boule blanche (ce qui est possible d'après le protocole $\left(\begin{array}{l}n\geqslant1\\b\geqslant1\end{array}\right)$), alors $X$ prend la valeur $1$.
$\triangleright$ Si chacun des deux tirages amène une boule blanche (…), alors $X$ prend la valeur $2$.
Ainsi, $\llbracket0,2\rrbracket\subset X(\Omega)$.

Donc, __par double inclusion__, $X(\Omega)=\llbracket0,2\rrbracket$.

$\odot$ __Calculons $\P([X=k])$, pour tout $k\in\llbracket0,2\rrbracket$.__
Notons, pour tout $i\in\{1,2\}$,
$N_i$ : « obtenir une boule noire au $i$-ième tirage »
et $B_i$ : « obtenir une boule blanche au $i$-ième tirage »

Soit $k\in\llbracket0,2\rrbracket$.
__Raisonnons par disjonction des cas :__

* __1er cas : $k=0$__
Alors, $[X=k]$ est réalisé ssi « chacun des 2 tirages amène une boule noire est réalisé »
ssi $N_1$ et $N_2$ sont réalisés
Donc, $[X=k]=N_1\cap N_2$
Donc, $$\begin{aligned}\P(X=k)&=\P(N_1\cap N_2)\\&\underset{(1)}{=}\P(N_1)\times\P_{N_1}(N_2)\\&\underset{(2)}{=}\frac{n}{n+b}\times\frac{n-1}{n+b-1}\\&=\frac{n(n-1)}{(n+b)(n+b-1)}\end{aligned}$$
$(1)$ : D'après la __formule des probabilités composées__ $(\P(N_1)\neq0)$
$(2)$ : __Par équiprobabilité__ à chaque tirage et d'après le protocole (tirage sans remise)

* __2ème cas : $k=2$__
En raisonnant comme au niveau du 1er cas, en intervertissant le rôle joué par les boules blanches et par les boules noires, on a :
$$[X=k]=B_1\cap B_2$$
puis
$$\P(X=k)=\frac{b(b-1)}{(n+b)(n+b-1)}$$

* __3ème cas : $k=1$__
Alors :
$[X=k]$ est réalisé ssi $[X=1]$ est réalisé
ssi « On obtient très exactement une boule blanche à l'issue des deux tirages » est réalisé
ssi « le 1er tirage amène une boule blanche et le deuxième tirage amène une boule noire ou le 1er tirage amène une boule noire et le 2ème tirage amène une boule blanche » est réalisé
ssi $N_1\cap B_2$ est réalisé ou $B_1\cap N_2$ est réalisé
ssi $(N_1\cap B_2)\cup(B_1\cap N_2)$ est réalisé
Ainsi, $[X=k]=(N_1\cap B_2)\cup(B_1\cap N_2)$
Donc :
$$\begin{aligned}\P([X=k])&=\P\big((N_1\cap B_2)\cup(B_1\cap N_2)\big)\\&\underset{(1)}{=}\P(N_1\cap B_2)+\P(B_1\cap N_2)\\&\underset{(2)}{=}\P(N_1)\times\P_{N_1}(B_2)+\P(B_1)\times\P_{B_1}(N_2)\\&\underset{(3)}{=}\frac{n}{n+b}\times\frac{b}{n+b-1}+\frac{b}{n+b}\times\frac{n}{n+b-1}\\&=\frac{2nb}{(n+b)(n+b-1)}\end{aligned}$$
$(1)$ : __Par incompatibilité des événements $N_1\cap B_2$ et $B_1\cap N_2$__ (car $N_1$ et $B_1$ le sont) et additivité de $\P$.
$(2)$ : __D'après la formule des probabilités composées__ $(\P(N_1)\neq0$ et $\P(B_1)\neq0)$
$(3)$ : __Par équiprobabilité des 2 tirages__ (et d'après le protocole

Donc, [[la loi de $X$ nous est donnée par : $$\begin{cases}X(\Omega)=\llbracket0;2\rrbracket\\[4pt]\P([X=0])=\dfrac{n(n-1)}{(n+b)(n+b-1)}\\[8pt]\P([X=1])=\dfrac{2nb}{(n+b)(n+b-1)}\\[8pt]\P([X=2])=\dfrac{b(b-1)}{(n+b)(n+b-1)}\end{cases}$$]]`,
    },
    {
      id: 'schema-binomial',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Reconnaître un schéma binomial',
      motsCles: ['schéma binomial', 'loi binomiale', 'épreuves de Bernoulli', 'indépendance', 'nombre de succès', 'loi usuelle', 'Exercice 16'],
      source: 'Exercice 16',
      corps: String.raw`!! **Exercice 16 :** On lance 10 fois successivement le même dé octaédrique supposé parfaitement équilibré.
On note $X$ la variable aléatoire égale au nombre de fois où l'on a obtenu le chiffre 1 suite à ces 10 lancers.
Déterminer la loi de $X$.

Déterminons la loi de $X$.
On reconnaît un __schéma binomial.__
Par définition, la variable aléatoire $X$ est égale au nombre de succès (« Obtenir le chiffre 1 »), suite à la répétition de __10__ épreuves de Bernoulli (identiques et) __indépendantes__ (par indépendance des lancers (on fait cette hypothèse raisonnable ici)) de probabilité égale à $\dfrac{1}{8}$ __(par équiprobabilité à chaque__ lancer, le dé étant octaédrique et équilibré).

Donc, [[$X$ suit la loi binomiale de paramètres $10$ et $1/8$.]]
On écrit : $X\hookrightarrow\mathcal{B}(10;1/8)$
Donc, par définition de la loi $\mathcal{B}(10;1/8)$,
[[$$\begin{cases}X(\Omega)=\llbracket0;10\rrbracket\\[4pt]\forall k\in X(\Omega),\ \P([X=k])=\dbinom{10}{k}\left(\dfrac{1}{8}\right)^k\left(\dfrac{7}{8}\right)^{10-k}\end{cases}$$]]`,
    },
    {
      id: 'schema-uniforme',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Reconnaître un schéma uniforme',
      motsCles: ['loi uniforme', 'équiprobabilité', 'tirage', 'protocole', 'loi usuelle'],
      corps: String.raw`Par définition de $X$ et du protocole
$$X(\Omega)=\ent{a}{b}$$
et par __équiprobabilité lors du tirage__,
$X$ prend ==chacune des $b-a+1$ valeurs de l'intervalle $\ent{a}{b}$ avec la même probabilité== égale à $p$

Donc, [[$X\hookrightarrow\mathcal{U}(\ent{a}{b})$]]`,
    },
    {
      id: 'schema-geometrique',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Reconnaître un schéma géométrique',
      motsCles: ['loi géométrique', 'rang du premier succès', 'épreuves de Bernoulli', 'indépendance', 'loi usuelle'],
      corps: String.raw`On reconnaît une loi géométrique
Par définition, $X$ est égal au rang d'apparition du premier succès suite à un nombre illimité d'épreuves de Bernoulli indépendantes
et la probabilité de succès à chaque épreuve vaut $p$
[[$X\hookrightarrow\mathcal{G}(p)$]]`,
    },
    {
      id: 'loi-maximum-fonction-repartition',
      ajoute: '2026-11-12',
      modifie: '2026-11-14',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi d\'un maximum par le calcul de P(M ⩽ k)',
      motsCles: ['maximum', 'max', 'fonction de répartition', 'P(M≤k)', 'loi uniforme', 'indépendance', 'tirages avec remise', 'Proposition 46', 'Exercice 17'],
      source: 'Exercice 17',
      corps: String.raw`!! **Exercice 17 :** Soit $n\geqslant2$. On considère l'expérience aléatoire qui consiste à tirer successivement au hasard avec remise 2 boules dans une urne contenant $n$ boules numérotées de 1 et à $n$.
On appelle $M$ la variable aléatoire égale au plus grand des deux numéros obtenus.
Déterminer la loi de $M$.

On suppose que l'on dispose d'un espace probabilisé $(\Omega,\mathcal{T},\P)$ modélisant la présente expérience aléatoire.

Pour tout $i\in\{1,2\}$, notons $X_i$ la variable aléatoire égale au numéro obtenu au $i$-ième tirage.
On a, par définition de $M$,
$$\forall\omega\in\Omega,\ M(\omega)=\begin{cases}X_1(\omega)&\text{si }X_1(\omega)\geqslant X_2(\omega)\\X_2(\omega)&\text{sinon}\end{cases}$$
Donc :
$$\forall\omega\in\Omega,\ M(\omega)=\max(X_1(\omega),X_2(\omega)).$$
Donc :
$$M=\max(X_1,X_2)$$
Déterminons la loi de $M$.
Soit $i\in\{1;2\}$
Alors, par définition de $X_i$, $X_i(\Omega)=\llbracket1,n\rrbracket$ et $X_i$ prend chacune des $n$ valeurs de l'ensemble $\llbracket1,n\rrbracket$ avec la même probabilité égale à $\dfrac{1}{n}$ (par équiprobabilité lors des deux tirages d'après le protocole (tirages avec remise, « au hasard »)).
Donc : $X_i\hookrightarrow\mathcal{U}(\llbracket1,n\rrbracket)$, et ce pour tout $i\in\{1,2\}$.
On a : $(*)\ \begin{cases}\forall i\in\{1,2\},\ X_i(\Omega)=\llbracket1,n\rrbracket\\\forall k\in\llbracket1,n\rrbracket,\ \P([X=k])=1/n\end{cases}$
De plus, les tirages s'effectuant avec remise, $X_1$ et $X_2$ peuvent être supposées indépendantes (pour $\P$) $(**)$
On a :
$$\begin{aligned}M(\Omega)&\underset{(0)}{=}\max(X_1,X_2)(\Omega)\\&\underset{(1)}{=}\{\max(x_1,x_2),\ (x_1,x_2)\in X_1(\Omega)\times X_2(\Omega)\}\\&\underset{(2)}{=}\{\max(x_1,x_2),\ (x_1,x_2)\in\llbracket1,n\rrbracket^2\}\\&\underset{(3)}{=}\llbracket1,n\rrbracket\end{aligned}$$
$(0)$ : car $M=\max(X_1,X_2)$
$(1)$ : par indépendance de $X_1$ et de $X_2$.
$(2)$ : D'après $(*)$
$(3)$ : D'après un raisonnement par double inclusion

Soit $k\in\llbracket1,n\rrbracket$.
On a :
$$\begin{aligned}\P(M\leqslant k)&=\P(\max(X_1,X_2)\leqslant k)\\&\underset{(1)}{=}\P([X_1\leqslant k]\cap[X_2\leqslant k])\\&\underset{(2)}{=}\P(X_1\leqslant k)\P(X_2\leqslant k)\\&\underset{(3)}{=}F_{X_1}(k)F_{X_2}(k)\\&\underset{(4)}{=}F_{X_1}(k)F_{X_1}(k)\\&=(F_{X_1}(k))^2\\&=(\P(X_1\leqslant k))^2\\&\underset{(5)}{=}\left(\P\left(\bigcup_{i=1}^{k}[X_1=i]\right)\right)^2\\&\underset{(6)}{=}\left(\sum_{i=1}^{k}\P(X_1=i)\right)^2\\&\underset{(7)}{=}\left(\sum_{i=1}^{k}\frac{1}{n}\right)^2\\&\underset{(8)}{=}\left(k\times\frac{1}{n}\right)^2\\&=\left(\frac{k}{n}\right)^2\end{aligned}$$
$(1)$ : l'événement $[\max(X_1,X_2)\leqslant k]$ est réalisé si et seulement si les événements $[X_1\leqslant k]$ et $[X_2\leqslant k]$ sont réalisés (conséquence de la définition de la notation « max » et de la transitivité de « $\leqslant$ »)
$(2)$ : __par indépendance__ des variables aléatoires $X_1$ et $X_2$ justifiée au niveau de $(**)$ et par théorème (prop 47 (i) $\Rightarrow$ (ii)), $\underline{]{-\infty},k]}$ étant un intervalle ($[X_1\leqslant k]\cap[X_2\leqslant k]=[X_1\in\,]{-\infty},k]]\cap[X_2\in\,]{-\infty},k]]$)
$(3)$ : par définition de la fonction de répartition $F_{X_i}$ de $X_i$, et ce pour tout $i\in\{1;2\}$
$(4)$ : d'après $(*)$, $X_1$ et $X_2$ suivent la même loi. Donc, par théorème, $X_1$ et $X_2$ ont la même fonction de répartition. Donc, $F_{X_1}=F_{X_2}$
$(5)$ : d'après $(*)$, $X_1(\Omega)=\llbracket1,n\rrbracket$. De plus, $k\in\llbracket1,n\rrbracket$. Donc, $[X_1\leqslant k]$ est réalisé si et seulement s'il existe $i\in\llbracket1,k\rrbracket$ tel que $[X_1=i]$ est réalisé. Donc, $[X_1\leqslant k]=\displaystyle\bigcup_{i=1}^{k}[X_1=i]$
$(6)$ : __par incompatibilité__ deux à deux des événements $[X_1=i]$ $(i\in\llbracket1,k\rrbracket)$ et additivité de $\P$.
$(7)$ : d'après $(*)$ et car $\llbracket1,k\rrbracket\subset\llbracket1,n\rrbracket$ (car $k\in\llbracket1,n\rrbracket$)
$(8)$ : par théorème (somme usuelle)

Ainsi :
$$\forall k\in\llbracket1,n\rrbracket,\ \P(M\leqslant k)=\left(\frac{k}{n}\right)^2$$
Or :
$\odot$ D'une part,
$$\begin{aligned}\P(M\leqslant0)&\underset{(1)}{=}\P(\emptyset)\\&\underset{(2)}{=}0\end{aligned}$$
$(1)$ : Comme $M(\Omega)=\llbracket1,n\rrbracket$, $[M\leqslant0]=\emptyset$
$(2)$ : Par théorème

$\odot$ D'autre part :
$$\begin{aligned}\left(\frac{0}{n}\right)^2&=0^2\\&=0\end{aligned}$$
Donc, $\P(M\leqslant0)=\left(\dfrac{0}{n}\right)^2$
Donc : $\forall k\in\llbracket0,n\rrbracket$, $\P(M\leqslant k)=\left(\dfrac{k}{n}\right)^2\ (*)$
Or : $M(\Omega)=\llbracket1,n\rrbracket$ et $\llbracket1,n\rrbracket\subset\Z$
Donc : $M(\Omega)\subset\Z$.
Donc, par théorème :
$$\forall k\in\Z,\ \P(M=k)=\P(M\leqslant k)-\P(M\leqslant k-1)$$
Or, $\llbracket1,n\rrbracket\subset\Z$.
Donc :
$$\forall k\in\llbracket1,n\rrbracket,\ \P(M=k)=\P(M\leqslant k)-\P(M\leqslant k-1)$$
Or,
$$\forall k\in\llbracket1,n\rrbracket,\ (k,k-1)\in\llbracket0,n\rrbracket^2$$
Donc, d'après $(*)$ :
$$\forall k\in\llbracket1,n\rrbracket,\ \P(M=k)=\left(\frac{k}{n}\right)^2-\left(\frac{k-1}{n}\right)^2$$`,
    },
    {
      id: 'loi-probabilites-totales-lois-conditionnelles',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi par la formule des probabilités totales (lois conditionnelles géométriques)',
      motsCles: ['loi conditionnelle', 'schéma géométrique', 'loi géométrique', 'formule des probabilités totales', 'système complet d\'événements', 'SCE', 'double inclusion', 'Exercice 18'],
      source: 'Exercice 18',
      corps: String.raw`!! **Exercice 18 :** On dispose d'une urne comportant initialement 2 boules noires et 2 boules blanches.
On considère l'expérience aléatoire consistant :
• dans un premier temps, à extraire une boule dans cette urne, sans la remettre dans l'urne ;
• dans un deuxième temps, à effectuer une série illimitée de tirages avec remise dans cette urne.
On se place dans un espace probabilisé $(\Omega,\mathcal{T},\P)$ adéquat.
On note $N$ : « la boule extraite et non remise dans l'urne est noire »
On note $X$ la variable aléatoire égale au rang d'apparition de la première boule blanche, dans la succession illimitée de tirages.
On admet que l'événement « Ne jamais tirer de boule blanche lors de la deuxième épreuve » est quasi-impossible.
1) Déterminer la loi conditionnelle de $X$ sachant $N$.
2) Déterminer la loi conditionnelle de $X$ sachant $\overline{N}$.
3) Déduire des questions précédentes la loi de $X$.

1) Déterminons la loi conditionnelle de $X$ sachant $N$.
Par équiprobabilité lors de l'unique tirage effectué dans un 1er temps, et d'après le protocole :
$$\begin{aligned}\P(N)&=\frac{2}{4}\\&=\frac{1}{2}\end{aligned}$$
Donc, $\P(N)\neq0$.
Donc, la loi de $X$ sachant $N$ est bien définie

||$(*)$||Sachant $N$, on reconnaît un __schéma géométrique__
Sachant $N$, $X$ est égale au rang d'apparition du 1er succès (« Obtenir une boule blanche »)
suite à la répétition d'un nombre illimité d'épreuves de Bernoulli indépendantes (les tirages s'effectuent __avec remise__) dont la probabilité de succès à chaque épreuve vaut $\dfrac{2}{3}$ __par équiprobabilité à tous les tirages__
Ainsi, [[sachant $N$, $X$ suit la loi géométrique de paramètre $\dfrac{2}{3}$.]]
Donc, [[$$\begin{aligned}\forall k\in\N^*,\ \P_N(X=k)&=\left(1-\frac{2}{3}\right)^{k-1}\times\frac{2}{3}\\&=\left(\frac{1}{3}\right)^{k-1}\times\frac{2}{3}\end{aligned}$$]]

2) De la même manière qu'en 1), on montre que [[la loi de $X$ sachant $\overline{N}$ est la loi géométrique de paramètre $1/3$.]]
En effet, sachant $\overline{N}$ réalisé d'après le protocole, l'urne comporte très exactement $4-1$, autrement dit 3 boules dont 1 boule blanche, et ce avant chaque tirage effectué dans un deuxième temps
Donc, [[$$\begin{aligned}\forall k\in\N^*,\ \P([X=k])&=\left(1-\frac{1}{3}\right)^{k-1}\times\frac{1}{3}\\&=\left(\frac{2}{3}\right)^{k-1}\times\frac{1}{3}\end{aligned}$$]]

3) On suppose que $X$ prend la valeur $-1$ ssi « l'on ne tire jamais de boules blanches lors de la 2ème épreuve » est réalisé.
D'après l'énoncé, $\P(X=-1)=0$
Par définition de $X$, et d'après ce qui précède,
$$X(\Omega)\subset\{-1\}\cup\N^*$$
Soit $k\in\{-1\}\cup\N^*$
__Raisonnons par disjonction des cas :__

> $\odot$ __1er cas : $k=-1$__
Alors, d'après ce qui précède, $\P([X=k])=0$

> $\odot$ __2ème cas : $k\in\N^*$__
Comme $N$ est un événement, par théorème, $\{N;\overline{N}\}$ est un SCE.
Or, $\P(N)=\dfrac{1}{2}$ et $\dfrac{1}{2}\in\,]0,1[$
Donc, $\begin{cases}\P(N)\neq0\\\P(\overline{N})\neq0\end{cases}$
Donc, d'après la __formule des probabilités totales (avec conditionnement)__ relativement au SCE $\{N;\overline{N}\}$ de probabilité non nulle :
$$\begin{aligned}\P(X=k)&=\P(N)\times\P_N(X=k)+\P(\overline{N})\P_{\overline{N}}(X=k)\\&\underset{(1)}{=}\frac{1}{2}\times\left(\frac{1}{3}\right)^{k-1}\times\frac{2}{3}+\left(1-\frac{1}{2}\right)\times\left(\frac{2}{3}\right)^{k-1}\times\frac{1}{3}\\&=\left(\frac{1}{3}\right)^k+\left(\frac{1}{6}\right)\left(\frac{2}{3}\right)^{k-1}\end{aligned}$$
$(1)$ : d'après 1) et 2)

Ainsi, $$\begin{cases}X(\Omega)\subset\{-1\}\cup\N^*\\\forall k\in\N^*,\ \P(X=k)=\left(\dfrac{1}{3}\right)^k+\dfrac{1}{6}\left(\dfrac{2}{3}\right)^{k-1}\\\P(X=-1)=0\end{cases}$$
Or, $\forall k\in\N^*$, $\left(\dfrac{1}{3}\right)^k+\dfrac{1}{6}\left(\dfrac{2}{3}\right)^{k-1}>0$.
Donc, $\forall k\in\N^*$, $\P(X=k)\neq0$
Donc, nécessairement,
$$\forall k\in\N^*,\ [X=k]\neq\emptyset.$$
Donc,
$$\forall k\in\N^*,\ \exists\omega\in\Omega,\ X(\omega)=k$$
Donc, $\N^*\subset X(\Omega)$.
Par ailleurs, si, dans un deuxième temps, on n'obtient que des boules noires (ce qui est possible d'après le protocole), alors $X$ prend la valeur $-1$.
Donc, $-1\in X(\Omega)$
Donc, $\{-1\}\cup\N^*\subset X(\Omega)$.
Donc, __par double inclusion__, $X(\Omega)=\{-1\}\cup\N^*$.

Ainsi, [[la loi de $X$ nous est donnée par : $$X(\Omega)=\{-1\}\cup\N^*$$ $$\forall k\in X(\Omega),\ \P([X=k])=\begin{cases}0&\text{si }k=-1\\\left(\dfrac{1}{3}\right)^k+\dfrac{1}{6}\left(\dfrac{2}{3}\right)^{k-1}&\text{sinon}\end{cases}$$ où l'on a supposé que $X$ prend la valeur $-1$ ssi tous les tirages effectués dans un second temps amènent une boule noire]]`,
    },
    {
      id: 'variables-non-independantes',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Montrer que deux variables aléatoires ne sont pas indépendantes',
      motsCles: ['indépendance', 'non indépendantes', 'contre-exemple', 'loi uniforme', 'somme de variables', 'Exercice 19'],
      source: 'Exercice 19',
      corps: String.raw`!! **Exercice 19 :** On considère deux urnes, $\mathcal{U}_1$ et $\mathcal{U}_2$ contenant chacune 5 boules numérotées de 1 à 5.
On effectue un tirage au hasard dans $\mathcal{U}_1$ et on note $X_1$ le numéro obtenu, puis on effectue un tirage au hasard dans $\mathcal{U}_2$ et on note $X_2$ le numéro obtenu.
On suppose que l'on dispose d'espace probabilisé $(\Omega,\mathcal{T},\P)$ modélisant la présente expérience aléatoire.
1) Déterminer la loi de $X_1$ et la loi de $X_2$.
2) $X_1$ et $X_2$ sont-elles indépendantes ?
3) $X_1$ et $X_1+X_2$ sont-elles indépendantes ?

1) $\odot$ Identifions la loi suivie par $X_1$.
D'après l'énoncé et la définition de $X_1$,
$$X_1(\Omega)=\llbracket1,5\rrbracket$$
et __par équiprobabilité__ lors de l'unique tirage dans $\mathcal{U}_1$, $X$ prend chacune des 5 valeurs de l'ensemble $\llbracket1,5\rrbracket$ avec la même probabilité égale à $1/5$.
Donc : [[$X_1\hookrightarrow\mathcal{U}(\llbracket1,5\rrbracket)$]]
Autrement dit : [[$\begin{cases}X_1(\Omega)=\llbracket1,5\rrbracket\\\forall k\in X_1(\Omega),\ \P(X_1=k)=1/5\end{cases}$]]

$\odot$ De même, par symétrie du protocole vis-à-vis des urnes 1 et 2, on a :
[[$X_2\hookrightarrow\mathcal{U}(\llbracket1,5\rrbracket)$]]
Autrement dit : [[$\begin{cases}X_2(\Omega)=\llbracket1,5\rrbracket\\\forall k\in X_2(\Omega),\ \P(X=k)=1/5\end{cases}$]]

2) D'après le protocole (deux tirages effectués dans deux urnes physiquement indépendantes), [[$X_1$ et $X_2$ peuvent être supposées indépendantes pour $\P$.]]

3) $\odot$ On a :
$$\P(X_1=3)\underset{(1)}{=}1/5$$
$(1)$ : d'après 1) (car $3\in\llbracket1,5\rrbracket$)

$\odot$ Calculons : $\P(X_1+X_2=2)$
On a :
$[X_1+X_2=2]$ est réalisé $\underset{(1)}{\text{si et seulement si}}$ $[X_1=1]$ et $[X_2=1]$ sont réalisés
$(1)$ : En effet, d'après 1), $\begin{cases}X_1(\Omega)=\llbracket1,5\rrbracket\\X_2(\Omega)=\llbracket1,5\rrbracket\end{cases}$
Donc, $[X_1+X_2=2]=[X_1=1]\cap[X_2=1]$
Donc, $$\begin{aligned}\P([X_1+X_2=2])&=\P([X_1=1]\cap[X_2=1])\\&\underset{(1)}{=}\P([X_1=1])\P([X_2=1])\\&\underset{(2)}{=}\frac{1}{5}\times\frac{1}{5}\\&=\frac{1}{25}\end{aligned}$$
$(1)$ : Par indépendance de $X_1$ et $X_2$ par $\P$, justifiée en 2.
$(2)$ : D'après 1), car $1\in\llbracket1,5\rrbracket$.

Donc, d'après les 2 points $\odot$ précédents,
$$\begin{aligned}\P(X_1=3)\P(X_1+X_2=2)&=\frac{1}{5}\times\frac{1}{25}\\&=\frac{1}{125}\end{aligned}$$
Donc, $\P(X_1=3)\P(X_1+X_2=2)\neq0\ (*)$
De plus,
$$\begin{aligned}\P([X_1=3]\cap[X_1+X_2=2])&=\P([X_1=3]\cap[3+X_2=2])\\&=\P([X_1=3]\cap[X_2=-1])\\&\underset{(1)}{=}\P([X_1=3]\cap\emptyset)\\&\underset{(2)}{=}\P(\emptyset)\\&\underset{(3)}{=}0\end{aligned}$$
$(1)$ : Comme, d'après 1), $X_2(\Omega)$ et comme $-1<1$, $[X_2=-1]=\emptyset$
$(2)$ : Par absorbance de $\emptyset$ par « $\cap$ »
$(3)$ : Par théorème
Donc, $\P([X_1=3]\cap[X_1+X_2=2])=0\ (**)$
Donc, d'après $(*)$ et $(**)$, $\P([X_1=3]\cap[X_1+X_2=2])\neq\P(X_1=3)\P(X_1+X_2=2)$
Or, $\begin{cases}\text{d'après 1), }3\in X_1(\Omega)\\\text{comme }\P(X_1+X_2=2)\neq0,\ [X_1+X_2=2]\neq\emptyset\\\text{Donc, }2\in(X_1+X_2)(\Omega)\end{cases}$
Donc : $\exists(x,y)\in X_1(\Omega)\times(X_1+X_2)(\Omega)$, $\P([X_1=x]\cap[X_1+X_2=y])\neq\P(X_1=x)\P(X_1+X_2=y)$
Par ailleurs, $X_1$ et $X_1+X_2$ sont discrètes car $X_1$ et $X_2$ sont discrètes ($X_1(\Omega)$ et $X_2(\Omega)$ sont finis)
Donc, $X_1$ et $X_1+X_2$ ne sont pas indépendantes`,
    },
    {
      id: 'loi-produit-bernoulli-independantes',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi du produit XY : (XY)(Ω) par double inclusion',
      motsCles: ['produit', 'XY', 'loi de Bernoulli', 'indépendance', 'raisonnement par l\'absurde', 'double inclusion', 'Exercice 20'],
      source: 'Exercice 20, question 1)',
      corps: String.raw`!! **Exercice 20 :** Soient $X$ et $Y$ deux variables aléatoires discrètes définies sur un espace probabilisé $(\Omega,\mathcal{T},\P)$.
On suppose que $X$ et $Y$ sont indépendantes, et suivent toutes les deux la loi de Bernoulli de paramètre $\dfrac{1}{2}$.
1) Déterminer la loi de $XY$.

1) Par hypothèse, $X$ et $Y$ sont 2 VA définies sur $(\Omega,\mathcal{T},\P)$, suivant une loi de Bernoulli.
Donc, $X$ et $Y$ sont 2 VAD définies sur $(\Omega,\mathcal{T},\P)$.
Donc, par théorème, $XY$ est une VAD définie sur $(\Omega,\mathcal{T},\P)$.
On a :
$$(XY)(\Omega)\subset\{xy,\ (x,y)\in X(\Omega)\times Y(\Omega)\}$$
Or, $$\begin{aligned}\{xy,\ (x,y)\in X(\Omega)\times Y(\Omega)\}&\underset{(1)}{=}\{xy,\ (x,y)\in\{0,1\}^2\}\\&=\{0\times0,\ 0\times1,\ 1\times0,\ 1\times1\}\\&=\{0,0,0,1\}\\&=\{0,1\}\end{aligned}$$
$(1)$ : Comme $X\hookrightarrow\mathcal{B}(1/2)$ et $Y\hookrightarrow\mathcal{B}(1/2)$, $X(\Omega)=\{0,1\}=Y(\Omega)$

Donc, $(XY)(\Omega)\subset\{0,1\}$.
De plus, $[XY=1]\underset{(1)}{=}[X=1]\cap[Y=1]$
$(1)$ : D'après ce qui précède, $\begin{cases}X(\Omega)=\{0,1\}\\Y(\Omega)=\{0,1\}\end{cases}$ et $\forall(x,y)\in\{0,1\}^2$, $xy=1\iff x=1$ et $y=1$
Donc, $$\begin{aligned}\P(XY=1)&=\P([X=1]\cap[Y=1])\\&\underset{(1)}{=}\P(X=1)\P(Y=1)\\&\underset{(2)}{=}\frac{1}{2}\times\frac{1}{2}\\&=\frac{1}{4}\end{aligned}$$
$(1)$ : Par indépendance de $X$ et de $Y$
$(2)$ : Car $X$ et $Y$ suivent la loi de Bernoulli de paramètre $1/2$.
Donc,
$$\begin{cases}XY(\Omega)\subset\{0,1\}\ (A)\\\P(XY=1)=1/4\ (C)\end{cases}$$
Donc, $\P(XY=1)\neq0$
Donc, $[XY=1]\neq\emptyset$
Donc, $1\in XY(\Omega)\ (B)$

__Raisonnons par l'absurde__ et supposons que $0\notin(XY)(\Omega)$

> Alors, d'après $(A)$ et $(B)$, $(XY)(\Omega)=\{1\}$
Or, $XY$ est discrète.
Donc, par théorème, $\sum\limits_{k\in(XY)(\Omega)}\P(XY=k)=1$
Donc, $\P(XY=1)=1$
Or, d'après $(C)$, $\P(XY=1)=1/4$.
Donc, on a obtenu une contradiction.
Donc, $0\in(XY)(\Omega)$.

Donc, $\{0,1\}\subset(XY)(\Omega)$
Donc, d'après $(A)$, par double inclusion, $(XY)(\Omega)=\{0,1\}$
De plus, d'après $(C)$, $\P(XY=1)=\dfrac{1}{4}$
Donc, [[$XY\hookrightarrow\mathcal{B}\left(\dfrac{1}{4}\right)$]]`,
    },
    {
      id: 'esperance-existence-ou-non',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Espérance : divergence ou convergence de la série de terme général nP(X = n)',
      motsCles: ['espérance', 'convergence absolue', 'positivité du terme général', 'série de Riemann', 'série géométrique dérivée', 'Exercice 21'],
      source: 'Exercice 21',
      corps: String.raw`!! **Exercice 21 :** Soit $X$ une variable aléatoire définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ vérifiant $X(\Omega)=\N^*$.
1) On suppose que :
$$\forall n\in\N^*,\ \P(X=n)=\frac{1}{n}-\frac{1}{n+1}$$
et l'on admet que $\left(\dfrac{1}{n}-\dfrac{1}{n+1}\right)_{n\in\N^*}$ définit bien une loi de probabilité discrète.
Montrer que $X$ ne possède pas d'espérance.
2) On suppose que :
$$\forall n\in\N^*,\ \P(X=n)=\left(\frac{1}{2}\right)^n$$
et l'on admet que $\left(\left(\dfrac{1}{2}\right)^n\right)_{n\in\N^*}$ définit bien une loi de probabilité discrète.
Montrer que $X$ possède une espérance et expliciter $E(X)$.

1) Par hypothèse, $X(\Omega)=\N^*$.
Or, $\N^*$ est un ensemble dénombrable.
Donc, $X$ est une variable aléatoire __discrète non finie__.
Alors, $X$ admet une espérance ssi la série $\sum\limits_{n\geqslant1}n\P(X=n)$ converge absolument
$\underset{(1)}{\text{ssi}}$ la série $\sum\limits_{n\geqslant1}n\P(X=n)$ converge
$(1)$ : par positivité du terme général : $\forall n\in\N^*$, $n\P(X=n)\geqslant0$.
Or,
$$\begin{aligned}\forall n\in\N^*,\ n\P(X=n)&=n\left(\frac{1}{n}-\frac{1}{n+1}\right)\\&=n\left(\frac{n+1-n}{n(n+1)}\right)\\&=\frac{1}{n+1}\end{aligned}$$
Or, la série $\sum\limits_{n\geqslant1}\dfrac{1}{n+1}$ diverge en tant que __série de Riemann de paramètre 1__ à un changement d'indice par translation près (« $m=n+1$ »)
Donc, la série $\sum\limits_{n\geqslant1}n\P(X=n)$ diverge
Donc, en vertu des équivalences précédentes, [[$X$ ne possède pas d'espérance.]]

2) Par hypothèse, $X(\Omega)=\N^*$.
Or, $\N^*$ est dénombrable.
Donc, $X$ est une __VAD non finie.__
Alors,
$X$ admet une espérance ssi la série $\sum\limits_{n\geqslant1}n\P(X=n)$ converge absolument
$\underset{(1)}{\text{ssi}}$ la série $\sum\limits_{n\geqslant1}n\P(X=n)$ converge
$(1)$ : Par positivité du terme général
Or :
$$\begin{aligned}\forall n\in\N^*,\ n\P(X=n)&=n\left(\frac{1}{2}\right)^n\\&=n\left(\frac{1}{2}\right)^{n-1+1}\\&=n\left(\frac{1}{2}\right)^{n-1}\frac{1}{2}\\&=\frac{1}{2}n\left(\frac{1}{2}\right)^{n-1}\end{aligned}$$
Or, la série $\sum\limits_{n\geqslant1}\dfrac{1}{2}n\left(\dfrac{1}{2}\right)^{n-1}$ converge en tant que __série géométrique dérivée d'ordre 2 $\dfrac{1}{2}$__ à une constante multiplicative près $\left(\dfrac{1}{2}\right)$ et $\dfrac{1}{2}\in\,]-1,1[$.
Donc, la série $\sum\limits_{n\geqslant1}n\P(X=n)$ converge.
Donc, d'après les équivalences précédentes, $X$ possède une espérance et
$$\begin{aligned}E(X)&\underset{(1)}{=}\sum_{n=1}^{+\infty}n\P(X=n)\\&=\sum_{n=1}^{+\infty}\frac{1}{2}n\left(\frac{1}{2}\right)^{n-1}\\&=\frac{1}{2}\sum_{n=1}^{+\infty}n\left(\frac{1}{2}\right)^{n-1}\\&=\frac{1}{2}\times\frac{1}{\left(1-\frac{1}{2}\right)^2}\\&=\frac{1}{2}\times\frac{1}{\frac{1}{4}}\\&=\frac{1}{2}\times4\\&=2\end{aligned}$$
$(1)$ : $X(\Omega)=\N^*$.
Donc, [[$X$ possède une espérance et $E(X)=2$]]`,
    },
    {
      id: 'loi-fonction-variable-aleatoire',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi de Y = f(X) : Y(Ω), puis [Y = k] exprimé avec X',
      motsCles: ['transfert', 'Y = f(X)', 'image', 'Y(Ω)', 'loi de Bernoulli', 'loi uniforme', 'produit nul', 'disjonction des cas', 'Rademacher', 'Exemples 24'],
      source: 'Exemples 24',
      corps: String.raw`!! **Exemples 24 :**
1) Soit $p\in\,]0,1[$ et soit $X$ une variable aléatoire définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ dont la loi est donnée par : $X(\Omega)=\{-1;1\}$ et $\P(X=1)=p$ et $\P(X=-1)=1-p$
Remarque : si $p=\dfrac{1}{2}$, on dit que $X$ suit la loi de Rademacher.
Cette loi, simple mais hors-programme, intervient dans de nombreux sujets de Concours.
Déterminer la loi de $Y=\dfrac{X+1}{2}$.
2) On considère l'expérience aléatoire consistant à lancer une fois un dé cubique standard.
On note $X$ le numéro indiqué par le dé.
Déterminer la loi de $Y=(X-3)^2$.

1) On a : $$\begin{aligned}Y(\Omega)&\underset{(1)}{=}\left(\frac{X+1}{2}\right)(\Omega)\\&\underset{(2)}{=}\left\{\frac{x+1}{2};\ x\in X(\Omega)\right\}\\&=\left\{\frac{x+1}{2};\ x\in\{-1,1\}\right\}\\&=\left\{\frac{1+1}{2};\ \frac{1-1}{2}\right\}\\&=\{0,1\}\end{aligned}$$
$(1)$ : Par définition de $Y$.
$(2)$ : Par théorème (Prop 49)

De plus,
$$\begin{aligned}\P(Y=1)&=\P\left(\frac{X+1}{2}=1\right)\\&=\P(X+1=2)\\&=\P(X=1)\\&\underset{(1)}{=}p\end{aligned}$$
$(1)$ : D'après l'énoncé
Ainsi, $Y(\Omega)=\{0,1\}$
$\P(Y=1)=p$
Donc, [[$Y\hookrightarrow\mathcal{B}(p)$ ie $Y$ suit la loi de Bernoulli de paramètre $p$.]]

2) Par définition de $X$,
$X(\Omega)=\llbracket1;6\rrbracket$ et
$X$ prend chacune des 6 valeurs $\llbracket1;6\rrbracket$ avec la même probabilité égale à $1/6$, __par équiprobabilité__ lors du lancer (dé cubique standard)

Donc, $X\hookrightarrow\mathcal{U}(\llbracket1,6\rrbracket)$
Donc, $\begin{cases}X(\Omega)=\llbracket1,6\rrbracket\quad(*)\\\forall k\in X(\Omega),\ \P(X=k)=\dfrac{1}{6}\quad(**)\end{cases}$

Déterminons la loi de $Y$.
Par définition,
$$Y=(X-3)^2$$
Comme $X(\Omega)=\llbracket1,6\rrbracket$ et $\llbracket1,6\rrbracket$ est au plus dénombrable, $X$ est discrète.
De plus, $x\mapsto(x-3)^2$ est définie sur $\R$ et $X(\Omega)\subset\R$.
Donc, $Y$ est une VAD définie sur $(\Omega,\mathcal{T},\P)$ par théorème, $(\Omega,\mathcal{T},\P)$ étant un espace probabilisé adéquat modélisant la présente expérience aléatoire.
On a :
$$\begin{aligned}Y(\Omega)&=(X-3)^2(\Omega)\\&\underset{(1)}{=}\{(x-3)^2,\ x\in X(\Omega)\}\\&\underset{(2)}{=}\{(x-3)^2,\ x\in\llbracket1,6\rrbracket\}\\&=\{(1-3)^2,(2-3)^2,(3-3)^2,(4-3)^2,(5-3)^2,(6-3)^2\}\\&=\{4;1;0;1;4;9\}\\&=\{0,1,4,9\}\end{aligned}$$
$(1)$ : par théorème
$(2)$ : D'après $(*)$

Soit $k\in\{0,1,4,9\}$
__Raisonnons par disjonction des cas :__

* __1er cas : $k=0$__
On a : $$\begin{aligned}[Y=k]&=[Y=0]\\&=[(X-3)^2=0]\\&=\{\omega\in\Omega\mid(X(\omega)-3)^2=0\}\\&\underset{(1)}{=}\{\omega\in\Omega\mid X(\omega)-3=0\}\\&=\{\omega\in\Omega\mid X(\omega)=3\}\\&=[X=3]\end{aligned}$$
$(1)$ : d'après la règle du produit nul dans $\R$.
Donc, $$\begin{aligned}\P(Y=k)&=\P(X=3)\\&\underset{(1)}{=}\frac{1}{6}\end{aligned}$$
$(1)$ : d'après $(**)$ et car $3\in\llbracket1;6\rrbracket$.

* __2ème cas : $k=9$__
On a : $$\begin{aligned}[Y=k]&=[Y=9]\\&=[(X-3)^2=9]\\&=\{\omega\in\Omega\mid(X(\omega)-3)^2-9=0\}\\&=\{\omega\in\Omega\mid X(\omega)^2-2(3)X(\omega)+9-9=0\}\\&=\{\omega\in\Omega\mid X(\omega)^2-6X(\omega)=0\}\\&=\{\omega\in\Omega\mid X(\omega)(X(\omega)-6)=0\}\\&\underset{(1)}{=}\{\omega\in\Omega\mid X(\omega)=0\text{ ou }X(\omega)-6=0\}\\&\underset{(2)}{=}\{\omega\in\Omega\mid X(\omega)=6\}\\&=[X=6]\end{aligned}$$
$(1)$ : d'après la règle du produit nul dans $\R$.
$(2)$ : d'après $(*)$, $X(\Omega)=\llbracket1,6\rrbracket$. Or, $0\notin\llbracket1,6\rrbracket$. Donc : $\forall\omega\in\Omega$, $X(\omega)\neq0$
Donc, $$\begin{aligned}\P(Y=k)&=\P(X=6)\\&\underset{(1)}{=}\frac{1}{6}\end{aligned}$$
$(1)$ : d'après $(**)$ et car $6\in\llbracket1,6\rrbracket$.

* __3ème cas : $k=1$__
On a : $$\begin{aligned}[Y=k]&=[Y=1]\\&=[(X-3)^2=1]\\&=\{\omega\in\Omega\mid(X(\omega)-3)^2-1^2=0\}\\&=\{\omega\in\Omega\mid(X(\omega)-2)(X(\omega)-4)=0\}\\&\underset{(1)}{=}\{\omega\in\Omega\mid X(\omega)=2\text{ ou }X(\omega)=4\}\\&=\{\omega\in\Omega\mid X(\omega)=2\}\cup\{\omega\in\Omega\mid X(\omega)=4\}\\&=[X=2]\cup[X=4]\end{aligned}$$
$(1)$ : d'après la règle du produit nul dans $\R$.
Donc, $$\begin{aligned}\P(Y=k)&=\P([X=2]\cup[X=4])\\&\underset{(1)}{=}\P(X=2)+\P(X=4)\\&\underset{(2)}{=}\frac{1}{6}+\frac{1}{6}\\&=\frac{1}{3}\end{aligned}$$
$(1)$ Par incompatibilité des événements $[X=2]$ et $[X=4]$ et par additivité de $\P$.
$(2)$ : d'après $(**)$ et car $(2,4)\in\llbracket1,6\rrbracket^2$

* __4ème cas : $k=4$__
De la même manière qu'au 3ème cas, on montre que :
$[Y=k]=[X=1]\cup[X=5]$ et on en déduit de même que $\P(Y=k)=\dfrac{1}{3}$.

Donc, [[la loi de $Y$ nous est donnée par : $$\begin{cases}Y(\Omega)=\{0;1;4;9\}\\[4pt]\P(Y=0)=\dfrac{1}{6}=\P(Y=9)\\[8pt]\P(Y=4)=\dfrac{1}{3}=\P(Y=1)\end{cases}$$]]`,
    },
    {
      id: 'transfert-serie-exponentielle',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Théorème de transfert : espérance de f(X) par la série exponentielle',
      motsCles: ['théorème de transfert', 'espérance', 'série exponentielle', 'loi de probabilité discrète', 'changement d\'indice', 'factorielle', 'Exercice 23'],
      source: 'Exercice 23',
      corps: String.raw`!! **Exercice 23 :** Soit $(x_n)_{n\in\N}$ la suite réelle définie par :
$$\forall n\in\N,\ x_n=\frac{e^{-1}}{n!}$$
1) Montrer que la suite $(x_n)_{n\in\N}$ définit une loi de probabilité discrète.
Considérons une variable aléatoire discrète $X$ définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ telle que $X(\Omega)=\N$ et $\forall n\in\N,\ \P(X=n)=x_n$.
2) Montrer que $\dfrac{1}{1+X}$ admet une espérance que l'on explicitera.

1) $\odot$ On a :
$$\forall n\in\N,\ x_n=\frac{e^{-1}}{n!}$$
Or, $\begin{cases}e^{-1}>0\\\forall n\in\N,\ n!>0\end{cases}$
Donc, $\forall n\in\N$, $\dfrac{e^{-1}}{n!}>0$
Donc, $\forall n\in\N$, $x_n>0$
Donc, __$\forall n\in\N$, $x_n\geqslant0$__

$\odot$ Montrons que la série $\sum\limits_{n\geqslant0}x_n$ converge de somme 1.
On a :
$$\begin{aligned}\forall n\in\N,\ x_n&=\frac{e^{-1}}{n!}\\&=e^{-1}\times\frac{1}{n!}\\&=e^{-1}\times\frac{1^n}{n!}\end{aligned}$$
On reconnaît le terme général de la __série exponentielle de paramètre 1,__ à une constante multiplicative près.
Donc, par théorème, $\sum\limits_{n\geqslant0}x_n$ converge et
$$\begin{aligned}\sum_{n=0}^{+\infty}x_n&=\sum_{n=0}^{+\infty}e^{-1}\times\frac{1^n}{n!}\\&=e^{-1}\sum_{n=0}^{+\infty}\frac{1^n}{n!}\\&=e^{-1}\times e^1\\&=e^{-1+1}\\&=e^0\\&=1\end{aligned}$$
Donc, en vertu des deux points $\odot$ précédents, [[la suite $(x_n)_{n\in\N}$ définit une loi de probabilité discrète (non finie)]]

2) Montrons que $\dfrac{1}{1+X}$ possède une espérance, que l'on explicitera.
On a :
$\odot$ $X(\Omega)=\N\quad(*)$
$\odot$ $\forall n\in\N$, $\P(X=n)=\dfrac{e^{-1}}{n!}\ (=x_n)\quad(**)$

D'après $(*)$, comme $\N$ est dénombrable, $X$ est une VAD __non finie__.
De plus, $x\mapsto\dfrac{1}{1+x}$ est définie sur $\R\setminus\{-1\}$, a fortiori sur $\N$.
Alors : $\dfrac{1}{1+X}$ possède une espérance $\underset{(1)}{\text{ssi}}$ la série $\sum\limits_{n\geqslant0}\dfrac{1}{1+n}\P(X=n)$ converge absolument
$\underset{(2)}{\text{ssi}}$ la série $\sum\limits_{n\geqslant0}\dfrac{1}{1+n}\P(X=n)$ converge
$(1)$ : D'après le __théorème de transfert__ (dans le cas des transformées de VAD non finies)
$(2)$ : Par positivité du terme général $\left(\forall n\in\N,\ \begin{cases}\dfrac{1}{1+n}>0\\\P(X=n)\geqslant0\end{cases}\text{ Donc, }\forall n\in\N,\ \dfrac{1}{1+n}\P(X=n)\geqslant0\right)$

On a :
$$\begin{aligned}\forall n\in\N,\ \frac{1}{1+n}\P(X=n)&\underset{(1)}{=}\frac{1}{1+n}\,\frac{e^{-1}}{n!}\\&\underset{(2)}{=}\frac{e^{-1}}{(n+1)!}\\&=e^{-1}\times\frac{1^{n+1}}{(n+1)!}\end{aligned}$$
$(1)$ : D'après $(**)$
$(2)$ : Par propriété de la factorielle.

On reconnaît le terme général de la __série exponentielle de paramètre 1__ à un changement d'indice par translation près (« $k=n+1$ ») et à une constante multiplicative près $(e^{-1})$.
Donc, par théorème, la série $\sum\limits_{n\geqslant0}\dfrac{1}{1+n}\P(X=n)$ converge et :
$$\begin{aligned}\sum_{k=0}^{+\infty}\frac{1}{1+k}\P(X=k)&=\sum_{k=0}^{+\infty}e^{-1}\times\frac{1^{k+1}}{(k+1)!}\\&=e^{-1}\sum_{k=0}^{+\infty}\frac{1^{k+1}}{(k+1)!}\\&=e^{-1}\sum_{n=1}^{+\infty}\frac{1^n}{n!}\\&=e^{-1}\left(\sum_{n=0}^{+\infty}\frac{1^n}{n!}-\frac{1^0}{0!}\right)\\&=e^{-1}(e^1-1)\\&=1-e^{-1}\end{aligned}$$
Donc, en vertu des équivalences précédentes,
[[$\dfrac{1}{1+X}$ possède une espérance et $E\left(\dfrac{1}{1+X}\right)=1-e^{-1}$]]`,
    },
    {
      id: 'schema-binomial-tirages-avec-remise',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Reconnaître un schéma binomial (tirages avec remise)',
      motsCles: ['schéma binomial', 'loi binomiale', 'tirages avec remise', 'épreuves de Bernoulli', 'équiprobabilité', 'Exercice 24'],
      source: 'Exercice 24',
      corps: String.raw`!! **Exercice 24 :** Soit $n\in\N^*$.
Soit $(b,r)\in(\N^*)^2$.
On considère l'expérience aléatoire consistant à tirer successivement $n$ fois avec remise dans une urne comportant $b$ boules blanches et $r$ boules rouges.
On note $X$ la variable aléatoire égale au nombre de boules blanches obtenues à l'issue de ces $n$ tirages.
Déterminer la loi de $X$.

On reconnaît un __schéma binomial__. Par définition, $X$ compte le nombre de succès (« Obtenir une boule blanche ») suite à la répétition de $n$ épreuves de Bernoulli (identiques et) indépendantes (les tirages s'effectuant __avec__ remise). dont la probabilité à chaque épreuve vaut $\dfrac{b}{b+r}$, par __équiprobabilité__ à chaque tirage et d'après le protocole.
Donc, [[$X\hookrightarrow\mathcal{B}\left(n,\dfrac{b}{b+r}\right)$]]`,
    },
    {
      id: 'esperance-variance-transformee-affine',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Espérance et variance d\'une transformée affine aX + b',
      motsCles: ['transformée affine', 'linéarité de l\'espérance', 'variance', 'V(aX+b)', 'loi de Poisson', 'Exemple 30', 'Exemple 32'],
      source: 'Exemples 30 et 32',
      corps: String.raw`!! **Exemple 30 :** Soit $X$ une variable aléatoire discrète définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ suivant la loi de Poisson de paramètre 1.
Montrer que $3X+1$ possède une espérance et calculer cette espérance.

Posons $Y=3X+1$.
Par hypothèse, $X\hookrightarrow\mathcal{P}(1)$
Donc, par théorème, $X$ possède une espérance égale à 1.
Donc, par __propriété de linéarité de l'espérance__, $Y$ possède une espérance en tant que transformée __affine__ d'une telle variable et :
$$\begin{aligned}E(Y)&=3(E(X))+1\\&=3\times1+1\\&=4\end{aligned}$$
Donc, [[$3X+1$ possède une espérance et $E(3X+1)=4$]]

!! **Exemple 32 :** Soit $X$ une variable aléatoire suivant la loi $\mathcal{P}(1)$, définie sur un certain espace probabilisé $(\Omega,\mathcal{T},\P)$.
Montrer que $3X+1$ possède une variance que l'on explicitera.

Posons $Y=3X+1$.
Par hypothèse, $X\hookrightarrow\mathcal{P}(1)$
Donc, par théorème, $X$ possède une variance et $V(X)=1$.
Donc, par propriété de la variance, $Y$ possède une variance en tant que transformée __affine__ d'une telle variable $(X)$ et :
$$\begin{aligned}V(Y)&=V(3X+1)\\&=3^2V(X)\\&=3^2\times1\\&=9\end{aligned}$$
Donc, [[$3X+1$ possède une variance et $V(3X+1)=9$]]`,
    },
    {
      id: 'esperance-carre-koenig-huygens',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Espérance de X² par la formule de Koenig-Huygens',
      motsCles: ['moment d\'ordre 2', 'E(X²)', 'Koenig-Huygens', 'variance', 'loi binomiale', 'variable finie', 'Exemple 31'],
      source: 'Exemple 31',
      corps: String.raw`!! **Exemple 31 :** Soit $(n,p)\in\N^*\times[0,1]$.
Soit $X$ une variable aléatoire suivant la loi $\mathcal{B}(n,p)$ défini sur un espace probabilisé $(\Omega,\mathcal{T},\P)$.
Montrer que $X^2$ possède une espérance que l'on explicitera.

Par hypothèse, $X\hookrightarrow\mathcal{B}(n,p)$
Donc, $X(\Omega)=\llbracket0,n\rrbracket$
Or, $\llbracket0,n\rrbracket$ est un ensemble fini.
Donc, $X$ est une variable aléatoire discrète __finie.__
Donc, par théorème, $X$ possède un moment d'ordre 2.
Donc, $X^2$ possède une espérance.
Or, $X\hookrightarrow\mathcal{B}(n,p)$
Donc, $X$ possède une espérance et une variance, et :
$$\begin{cases}E(X)=np\\V(X)=np(1-p)\end{cases}$$
$X$ possédant une variance, __la formule de Koenig-Huygens__ s'applique et donne :
$$V(X)=E(X^2)-E(X)^2$$
Donc, $E(X^2)=V(X)+E(X)^2$
Donc, $$\begin{aligned}E(X^2)&=np(1-p)+(np)^2\\&=np(1-p+np)\end{aligned}$$
Donc, [[$X^2$ possède une espérance et $E(X^2)=np(1-p+np)$]]`,
    },
    {
      id: 'variance-variable-finie',
      ajoute: '2026-11-17',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Variance d\'une variable aléatoire discrète finie',
      motsCles: ['variance', 'variable finie', 'moment d\'ordre 2', 'E(X²)', 'théorème de transfert', 'Koenig-Huygens', 'fiche de route'],
      corps: String.raw`$X$ est une variable aléatoire discrète finie
Donc $X$ admet une espérance
$X$ étant une variable aléatoire discrète finie, $X$ admet un moment d'ordre 2 et le théorème de transfert (dans le cas des variables aléatoires discrètes finies) nous donne alors :
$$E(X^2)=\sum\limits_{x\in X(\Omega)}x^2\P(X=x)$$
$X$ admettant un moment d'ordre 2, $X$ admet une variance et d'après la formule de Koenig-Huygens :
$$V(X)=E(X^2)-E(X)^2$$`,
    },
    {
      id: 'reconnaitre-loi-uniforme',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Reconnaître une loi uniforme',
      motsCles: ['loi uniforme', 'équiprobabilité', 'tirage', 'Exemple 35'],
      source: 'Exemple 35',
      corps: String.raw`!! **Exemple 35 :** Soit $n\in\N$.
On considère une urne comportant $n+1$ boules numérotées de 0 à $n$, dans laquelle on effectue un tirage. On note $X$ le numéro obtenu.
Déterminer la loi de $X$.

Identifions la loi de $X$.
Par définition de $X$ et du protocole, $X(\Omega)=\llbracket0,n\rrbracket$ et, __par équiprobabilité lors du tirage,__ $X$ prend chacune des valeurs de $\llbracket0,n\rrbracket$ avec la même probabilité égale à $\dfrac{1}{n+1}$.
Donc, [[$X\hookrightarrow\mathcal{U}(\llbracket0,n\rrbracket)$]]`,
    },
    {
      id: 'loi-indicatrice-evenement',
      ajoute: '2026-11-12',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires',
      titre: 'Loi de l\'indicatrice d\'un événement',
      motsCles: ['indicatrice', 'loi de Bernoulli', 'variable certaine', 'événement', 'disjonction des cas', 'Exemples 36'],
      source: 'Exemples 36, 2)',
      corps: String.raw`!! **Exemples 36 :**
1) (Exemple type)
Soit $p\in[0,1]$. On lance une fois une pièce amenant Pile avec la probabilité $p$.
On note $X$ la variable aléatoire prenant la valeur 1 si on obtient Pile, 0 sinon.
Alors, $X\hookrightarrow\mathcal{B}(p)$
2) Soit $(\Omega,\mathcal{T},\P)$ un espace probabilisé.
Soit $A$ un événement.
Soit $X$ la variable aléatoire définie sur $(\Omega,\mathcal{T},\P)$ prenant la valeur 1 si $A$ est réalisé, et prenant la valeur 0 sinon.
Déterminer la loi de $X$.

2) __Raisonnons par disjonction des cas :__

> * __1er cas : $A=\emptyset$__
Alors, par définition de $X$,
$$\forall\omega\in\Omega,\ X(\omega)=0$$
Donc, $X$ est certaine égale à 0.

> * __2ème cas : $A=\Omega$__
Alors, par définition de $X$ :
$$\forall\omega\in\Omega,\ X(\omega)=1$$
Donc, $X$ est certaine égale à 1

> * __3ème cas : $A\neq\emptyset$ et $A\neq\Omega$__
Par définition de $X$ :
$X(\Omega)=\{0,1\}$
De plus,
$[X=1]$ est réalisé ssi $A$ est réalisé
Donc, $[X=1]=A$
Donc, $\P([X=1])=\P(A)$
Or, $X(\Omega)=\{0,1\}$
Donc, $X\hookrightarrow\mathcal{B}(\P(A))$

Donc, [[$\begin{cases}X\text{ est certaine égale à 0 si }A\text{ est impossible}\\X\text{ est certaine égale à 1 si }A\text{ est certain}\\X\hookrightarrow\mathcal{B}(\P(A))\text{ sinon}\end{cases}$]]`,
    },
    {
      id: 'montrer-densite-probabilite',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires à densité',
      titre: 'Montrer qu\'une fonction est une densité de probabilité',
      motsCles: ['densité de probabilité', 'positive', 'continue sauf en un nombre fini de points', 'intégrale converge de valeur 1', 'quatre points'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 6)',
      corps: String.raw`!! Dans ce problème, on considère la fonction $f$ définie sur $\R$ par :
$$\forall t\in\R,\ f(t)=\left\{\begin{array}{ll}0&\text{si }t<0\\\dfrac1{(1+t)^2}&\text{si }t\geqslant0\end{array}\right.$$
6) Montrer que $f$ est une densité de probabilité.

6) Montrons que $f$ est une densité de probabilité.

> • __$f$ est une fonction de la variable réelle à valeurs réelles définie sur $\R$__ ;

> • __$f$ est continue sur $\R$ sauf éventuellement en $0$__ :
D'après 2), $f$ est continue sur $\R^*$.

> • __$f$ est positive sur $\R$.__
En effet :
Soit $t\in\R$.
$*$ **1er cas** : $t<0$.
Alors, $f(t)=0$.
Donc, $f(t)\geqslant0$.
$*$ **2ème cas** : $t\geqslant0$.
Alors, $f(t)=\dfrac1{(1+t)^2}$.
Or, $(1+t)^2>0$.
Donc, $f(t)>0$.
Donc, $f(t)\geqslant0$.
Ainsi, $f(t)\geqslant0$, et ce pour tout $t\in\R$.

> • __L'intégrale $\displaystyle\int_{-\infty}^{+\infty}f(t)\,dt$ converge de valeur $1$.__
$*$ $f$ étant identiquement nulle sur $\R_-^*$, $\displaystyle\int_{-\infty}^0f(t)\,dt$ converge de valeur $0$.
$*$ Soit $x\geqslant0$.
Alors :
$$\begin{aligned}\int_0^xf(t)\,dt&=\int_0^x\frac1{(1+t)^2}\,dt\\&=\left[-\frac1{1+t}\right]_{t=0}^{t=x}\\&=-\frac1{1+x}-\left(-\frac1{1+0}\right)\\&=1-\frac1{1+x}\end{aligned}$$
Nous avons : $\lim\limits_{x\to+\infty}(x+1)=+\infty$.
Donc, par passage à l'inverse, puis produit puis somme :
$$\lim_{x\to+\infty}\left(1-\frac1{1+x}\right)=1$$
Ainsi, $\displaystyle\lim_{x\to+\infty}\int_0^xf(t)\,dt$ existe, est finie et vaut $1$.
Donc, $\displaystyle\int_0^{+\infty}f(t)\,dt$ converge de valeur $1$.
Ainsi, en vertu des deux points précédents, $\displaystyle\int_{-\infty}^{+\infty}f(t)\,dt$ converge de valeur
$$\begin{aligned}&\int_{-\infty}^{+\infty}f(t)\,dt\\&=\int_{-\infty}^0f(t)\,dt+\int_0^{+\infty}f(t)\,dt\\&=0+1=1\end{aligned}$$

Ainsi, en vertu des quatre points précédents, par théorème, [[$f$ est une densité de probabilité.]]`,
    },
    {
      id: 'fonction-repartition-densite',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires à densité',
      titre: 'Déterminer la fonction de répartition d\'une variable à densité',
      motsCles: ['fonction de répartition', 'F_X', 'densité', 'relation de Chasles', 'disjonction des cas', 'intégrale de -∞ à x'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 7)',
      corps: String.raw`!! Dans ce problème, on considère la fonction $f$ définie sur $\R$ par :
$$\forall t\in\R,\ f(t)=\left\{\begin{array}{ll}0&\text{si }t<0\\\dfrac1{(1+t)^2}&\text{si }t\geqslant0\end{array}\right.$$
6) Montrer que $f$ est une densité de probabilité.
Dans ce qui suit, on considère une variable aléatoire à densité $X$ définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ dont $f$ est une densité.
7) (a) Justifier que, pour tout $x\geqslant0$, $\displaystyle\int_{-\infty}^xf(t)\,dt$ converge et préciser sa valeur.
(b) En déduire la fonction de répartition $F_X$ de la variable aléatoire $X$.

7) (a) Justifions que, pour tout $x\geqslant0$, $\displaystyle\int_{-\infty}^xf(t)\,dt$ converge et préciser sa valeur.
Soit $x\geqslant0$.
D'après 6), $f$ est une densité de probabilité.
Donc, $\displaystyle\int_{-\infty}^xf(t)\,dt$ converge, et __la relation de Chasles__ $(\star)$ donne (les intégrales impropres mises en jeu étant convergentes) :
$$\begin{aligned}&\int_{-\infty}^xf(t)\,dt\\&=\int_{-\infty}^0f(t)\,dt+\int_0^xf(t)\,dt\quad(\star)\\&\underset{(1)}{=}\int_{-\infty}^00\,dt+\int_0^x\frac1{(t+1)^2}\,dt\\&=0+\int_0^x\frac1{(t+1)^2}\,dt\\&=\left[-\frac1{1+t}\right]_{t=0}^{t=x}\\&=-\frac1{1+x}+1\\&=1-\frac1{1+x}\end{aligned}$$
$(1)$ : comme $x\geqslant0$, $[0,x]\subset\R_+$, et on utilise alors la définition de $f$

Ainsi, [[pour tout $x\geqslant0$, l'intégrale $\displaystyle\int_{-\infty}^xf(t)\,dt$ converge et $\displaystyle\int_{-\infty}^xf(t)\,dt=1-\frac1{1+x}$.]]

(b) Déduisons-en la fonction de répartition $F_X$ de $X$.
$X$ est une variable aléatoire à densité dont $f$ est une densité.
Donc, par théorème, pour tout $x\in\R$, l'intégrale $\displaystyle\int_{-\infty}^xf(t)\,dt$ converge de valeur $F_X(x)$.
Soit $x\in\R$.
__Raisonnons par disjonction des cas__ :

> • **1er cas** : $x<0$.
Alors, $]-\infty,x]\subset\R_-^*$.
Ainsi, $\forall t\in\,]-\infty,x],\ f(t)=0$.
Ainsi :
$$\begin{aligned}F_X(x)&=\int_{-\infty}^xf(t)\,dt\\&=\int_{-\infty}^x0\,dt\\&=0\end{aligned}$$

> • **2ème cas** : $x\geqslant0$
Alors, d'après 7) (a) :
$$F_X(x)=\int_{-\infty}^xf(t)\,dt=1-\frac1{1+x}$$

Ainsi, [[$\forall x\in\R,\ F_X(x)=\left\{\begin{array}{ll}0&\text{si }x<0\\1-\dfrac1{1+x}&\text{si }x\geqslant0\end{array}\right.$]]`,
    },
    {
      id: 'esperance-densite-non-existence',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires à densité',
      titre: 'Montrer qu\'une variable à densité n\'admet pas d\'espérance',
      motsCles: ['espérance', 'converge absolument', 'tf(t)', 'critère de comparaison par équivalence', 'Riemann', 'diverge', 'si et seulement si'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 8)',
      corps: String.raw`!! Dans ce problème, on considère la fonction $f$ définie sur $\R$ par :
$$\forall t\in\R,\ f(t)=\left\{\begin{array}{ll}0&\text{si }t<0\\\dfrac1{(1+t)^2}&\text{si }t\geqslant0\end{array}\right.$$
On considère une variable aléatoire à densité $X$ définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$ dont $f$ est une densité.
8) (a) Étudier la nature de l'intégrale impropre $\displaystyle\int_0^{+\infty}tf(t)\,dt$.
(b) $X$ admet-elle une espérance ?

8) (a) Étudions la nature de l'intégrale impropre $\displaystyle\int_0^{+\infty}tf(t)\,dt$.
$t\mapsto tf(t)$ étant continue par morceaux sur $[0,+\infty[$ en tant que produit de deux telles fonctions, l'intégrale $\displaystyle\int_0^{+\infty}tf(t)\,dt$ n'est impropre qu'en $+\infty$.
Nous avons :
$$\forall t\in\R_+,\ tf(t)=t\frac1{(1+t)^2}$$
Or, $t\mapsto t+1$ est une fonction polynomiale de monôme dominant $t\mapsto t$.
Donc, par théorème :
$$t+1\underset{t\to+\infty}{\sim}t$$
Donc, élévation à la puissance $2$ $(\in\N)$, passage à l'inverse, produit et simplifications :
$$tf(t)\underset{t\to+\infty}{\sim}\frac1t$$
Or, $\displaystyle\int_1^{+\infty}\frac1t\,dt$ diverge en tant qu'__intégrale de Riemann impropre en $+\infty$ de paramètre $1$__ avec $1\leqslant1$.
De plus, $\forall t\geqslant1,\ tf(t)\geqslant0$ et $\dfrac1t\geqslant0$.
Donc, __d'après un critère de comparaison (par équivalence)__ dans le contexte de l'intégration généralisée de fonctions positives, nous en déduisons que $\displaystyle\int_1^{+\infty}tf(t)\,dt$ diverge.
Donc, nécessairement, [[$\displaystyle\int_0^{+\infty}tf(t)\,dt$ diverge.]]

(b) $X$ est une variable aléatoire à densité dont $f$ est une densité.
Alors :
$X$ admet une espérance
si et seulement si $\displaystyle\int_{-\infty}^{+\infty}tf(t)\,dt$ converge absolument
si et seulement si $\displaystyle\int_0^{+\infty}tf(t)\,dt$ converge absolument $(1)$
si et seulement si $\displaystyle\int_0^{+\infty}tf(t)\,dt$ converge $(2)$
$(1)$ : car $\forall t\in\R_-^*,\ tf(t)=t\times0=0$
$(2)$ : par positivité de l'intégrande sur $\R_+$ : $\forall t\in\R_+,\ tf(t)\geqslant0$

Or, d'après 8) (a), $\displaystyle\int_0^{+\infty}tf(t)\,dt$ diverge, et ne converge donc pas.
En vertu des équivalences précédentes, on en déduit que [[$X$ ne possède pas d'espérance.]]`,
    },
    {
      id: 'meme-loi-fonction-repartition',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires à densité',
      titre: 'Montrer que deux variables aléatoires suivent la même loi (fonction de répartition)',
      motsCles: ['même loi', 'fonction de répartition', 'caractérise la loi', 'loi uniforme', 'U([0,1[)', 'bijection réciproque', 'F_X = F_Y'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 9) (b)',
      corps: String.raw`!! On considère une variable aléatoire à densité $X$ définie sur un espace probabilisé $(\Omega,\mathcal{T},\P)$, de fonction de répartition $F_X:x\mapsto\left\{\begin{array}{ll}0&\text{si }x<0\\1-\dfrac1{1+x}&\text{si }x\geqslant0\end{array}\right.$ (question 7) (b)).
9) Soit $U$ une variable définie sur $(\Omega,\mathcal{T},\P)$ suivant la loi $\mathcal{U}([0,1[)$.
On pose $Y=\dfrac U{1-U}$ et l'on admet que $Y$ est une variable aléatoire définie sur $(\Omega,\mathcal{T},\P)$.
(a) Montrer que $x\mapsto1-\dfrac1{1+x}$ réalise une bijection strictement croissante de $\R_+$ sur $[0,1[$ de réciproque $y\mapsto\dfrac y{1-y}$.
(b) En déduire que $X$ et $Y$ suivent la même loi.

(b) Montrons que $X$ et $Y$ suivent la même loi.
Pour ce faire, montrons que $X$ et $Y$ possèdent la même fonction de répartition.
Notons $h$ l'application qui à tout $x\in\R_+$ associe le réel de $[0,1[$ $1-\dfrac1{1+x}$.
D'après 9) (a), $h$ est bijective et $\forall y\in[0,1[,\ h^{-1}(y)=\dfrac y{1-y}$.
Soit $y\in\R$.
Nous avons :
$$\begin{aligned}F_Y(y)&=\P(Y\leqslant y)\\&=\P\left(\frac U{1-U}\leqslant y\right)\\&\underset{(1)}{=}\P\left(h^{-1}(U)\leqslant y\right)\\&\underset{(2)}{=}\left\{\begin{array}{ll}\P(\varnothing)&\text{si }y<0\\\P(U\leqslant h(y))&\text{si }y\geqslant0\end{array}\right.\\&=\left\{\begin{array}{ll}0&\text{si }y<0\\F_U(h(y))&\text{si }y\geqslant0\end{array}\right.\\&\underset{(3)}{=}\left\{\begin{array}{ll}0&\text{si }y<0\\h(y)&\text{si }y\geqslant0\end{array}\right.\\&\underset{(4)}{=}F_X(y)\end{aligned}$$
$(1)$ : comme $U$ suit la loi $\mathcal{U}([0,1[)$, $U(\Omega)=[0,1[$ et $\forall t\in[0,1[,\ h^{-1}(t)=\dfrac t{1-t}$
$(2)$ : car $h$ réalise une bijection strictement croissante de $\R_+$ sur $[0,1[$ de réciproque $h^{-1}$ (qui est en particulier à valeurs dans $\R_+$)
$(3)$ : comme $U$ suit la loi $\mathcal{U}([0,1[)$, $\forall t\in[0,1],\ F_U(t)=t$, par théorème. De plus, $\forall y\geqslant0,\ h(y)\in[0,1[$.
$(4)$ : par définition de $h$ et d'après 7) (b)

Ainsi :
$$F_X=F_Y$$
Donc, les variables aléatoires $X$ et $Y$ ont la même fonction de répartition.
Or, __la fonction de répartition caractérise la loi.__
Donc, [[$X$ et $Y$ suivent la même loi.]]`,
    },
    {
      id: 'simuler-variable-densite-meme-loi',
      ajoute: '2026-12-13',
      domaine: 'probabilites',
      chapitre: 'Variables aléatoires à densité',
      titre: 'Simuler une variable à densité à l\'aide d\'une variable de même loi (Python)',
      motsCles: ['python', 'simulation', 'rd.random', 'loi uniforme', 'même loi', 'simulX', 'U/(1-U)'],
      source: 'Concours blanc n° 1 (2024-2025), problème 3, question 9) (c)',
      corps: String.raw`!! 9) Soit $U$ une variable définie sur $(\Omega,\mathcal{T},\P)$ suivant la loi $\mathcal{U}([0,1[)$.
On pose $Y=\dfrac U{1-U}$ et l'on admet que $Y$ est une variable aléatoire définie sur $(\Omega,\mathcal{T},\P)$.
(b) En déduire que $X$ et $Y$ suivent la même loi.
(c) **(Python)** Écrire une fonction Python d'entête %%def simulX():%% ne prenant aucun argument et simulant puis renvoyant une réalisation de $X$.

(c) **(Python)** Écrivons une fonction Python d'entête %%def simulX():%% ne prenant aucun argument et simulant puis renvoyant une réalisation de $X$.
D'après 9) (b), $X$ et $Y$ suivent la même loi.
Ainsi, simuler une réalisation de $X$ revient à simuler une réalisation de $Y$.
Or, $Y=\dfrac U{1-U}$ et $U$ suivant la loi $\mathcal{U}([0,1[)$.
On en déduit alors le script suivant :

%%%
import numpy.random as rd

def simulX():
    U = rd.random()
    return U/(1-U)
%%%`,
    },
    {
      id: 'justifier-chaine-markov',
      ajoute: '2026-12-12',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Justifier qu\'une suite de variables aléatoires définit une chaîne de Markov',
      motsCles: ['chaîne de Markov', 'homogène', 'définit une chaîne de Markov', 'propriété de Markov', 'probabilités conditionnelles', 'protocole', 'mobile'],
      source: 'Concours blanc n° 1 (2024-2025), problème 2, question 7) (a)',
      corps: String.raw`Justifions que $(X_n)_{n\in\N}$ définit une chaîne de Markov.

> • $(X_n)_{n\in\N}$ est, par hypothèse, une suite de variables aléatoires réelles définies sur le même espace probabilisé $(\Omega,\mathcal{T},\P)$.

> • Par définition des $X_n$ ($n\in\N$) et d'après le protocole de déplacement du mobile proposé dans l'énoncé, pour tout $n\in\N$, $X_n(\Omega)\subset\ent14$.

> • pour tout $n\in\N$, la valeur prise par $X_{n+1}$ ne dépend que de celle prise par $X_n$ et de son « choix aléatoire de déplacement » à l'instant $n+1$.
Ainsi (sous réserve d'existence des probabilités conditionnelles mises en jeu) :
$$\begin{aligned}&\forall n\in\N,\\&\forall(x_0,\dots,x_{n+1})\in\ent14^{n+2},\\&\P_{[X_0=x_0]\cap\dots\cap[X_n=x_n]}(X_{n+1}=x_{n+1})\\&=\P_{[X_n=x_n]}(X_{n+1}=x_{n+1})\end{aligned}$$

> • pour tout $(i,j)\in\ent14^2$, la suite réelle $\left(\P_{[X_n=i]}(X_{n+1}=j)\right)_{n\in\N}$ est, sous réserve qu'elle soit bien définie, constante (plus précisément, constante égale à $p$ ou constante égale à $1-2p$ en vertu du protocole).

En vertu des points précédents, [[$(X_n)_{n\in\N}$ définit une chaîne de Markov (homogène).]]`,
    },
    {
      id: 'graphe-probabiliste-matrice-transition',
      ajoute: '2026-12-09',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Montrer qu\'un graphe est probabiliste et donner sa matrice de transition',
      motsCles: ['graphe probabiliste', 'graphe fini orienté', 'poids des arcs', 'matrice de transition', 'naturellement associée', 'S, A, p'],
      source: 'Exemple 43',
      corps: String.raw`!! **Exemples 42 :** Exemple de représentation graphique d'un graphe probabiliste d'ordre 2 :
@@img/graphe-markov-exemple-53.png|Graphe probabiliste à deux sommets 1 et 2 : boucle 1/3 sur 1, de 1 vers 2 : 2/3, de 2 vers 1 : 3/4, boucle 1/4 sur 2.@@
**Exemple 43 :** Donner la matrice de transition naturellement associée à chacun des graphes probabilistes représentés dans les exemples précédents.

1) Posons $\mathcal{G}=(S,A,p)$
où l'on a posé $S=\ent12$
$A=\{(1,1),(1,2),(2,1),(2,2)\}$
et où $p$ désigne l'application de $A$ dans $\R$ définie par :
$$\left\{\begin{array}{l}p((1,1))=\frac13\\[0.5ex]p((1,2))=\frac23\\[0.5ex]p((2,1))=\frac34\\[0.5ex]p((2,2))=\frac14\end{array}\right.$$

Alors, $\mathcal{G}$ est un graphe probabiliste.
En effet :
$\bullet$ $(S,A)$ est un graphe fini orienté
($S$ est un ensemble fini non vide et $A$ est un sous-ensemble de $S^2$, autrement dit de l'ensemble des couples d'éléments de $S$)
$\bullet$ La somme des poids des arcs issus de chaque sommet $=1$.
En effet $S=\ent12$ et
$$\left\{\begin{aligned}p((1,1))+p((1,2))&=\frac13+\frac23=1\\p((2,1))+p((2,2))&=\frac34+\frac14=1\end{aligned}\right.$$
$\bullet$ $p$ est à valeurs dans $\R_+$

Par définition de $A$, et de $S$,
$\forall(i,j)\in S^2$, $(i,j)\in A$,
la matrice de transition associée à $\mathcal{G}$ est la matrice carrée d'ordre 2 $\big(p((i,j))\big)_{(i,j)\in\ent12^2}$
autrement dit la matrice
$$\begin{pmatrix}\frac13&\frac23\\[0.5ex]\frac34&\frac14\end{pmatrix}$$

Donc, si on considère le graphe $\mathcal{G}$ défini au niveau des premières lignes de la présente réponse, alors [[$\mathcal{G}$ est un graphe probabiliste dont une représentation graphique est proposée au niveau de Ex 42 1) et la matrice de transition $\left\{\begin{array}{l}\text{associée à}\\\text{de}\end{array}\right.$ $\mathcal{G}$ est la matrice $\begin{pmatrix}\frac13&\frac23\\[0.5ex]\frac34&\frac14\end{pmatrix}$]]`,
    },
    {
      id: 'markov-loi-xn-diagonalisation',
      ajoute: '2026-12-09',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Déterminer la loi de $X_n$ en diagonalisant la matrice de transition',
      motsCles: ['chaîne de Markov', 'loi de X_n', 'V_n=V_0M^n', 'matrice de transition', 'diagonaliser', 'puissance n-ième', 'spectre', 'deux pièces'],
      source: 'Exemple 51',
      corps: String.raw`!! **Exemple 46 :** (Exemple introductif)
Supposons que l'on dispose de deux pièces de monnaie numérotées respectivement 1 et 2.
La pièce de monnaie numérotée 1 amène Pile à chaque lancer avec la probabilité $1/3$, Face avec la probabilité $2/3$.
La pièce de monnaie numérotée 2 amène Pile à chaque lancer avec la probabilité $1/4$, Face avec la probabilité $3/4$.
On effectue une succession illimitée de lancers selon le protocole suivant : la pièce utilisée à l'instant 0 est choisie au hasard entre les deux pièces et, pour tout $n\in\N$, si le lancer effectué à l'instant $n$ amène Face, alors le lancer effectué à l'instant $n+1$ s'effectue avec l'autre pièce.
On suppose l'expérience aléatoire modélisée par un espace probabilisé $(\Omega,\mathcal{T},\P)$.
Pour tout $n\in\N$, on note $X_n$ la variable aléatoire égale au numéro de la pièce utilisée à l'instant $n$.
**Exemple 51 :** On reprend l'exemple introductif.

D'après la proposition précédente et les calculs précédemment effectués, nous avons, pour tout $n\in\N$ :
$$\begin{aligned}&\big(\P(X_n=1)\ \ \P(X_n=2)\big)\\&=V_n\\&=V_0M^n\\&=\big(\P(X_0=1)\ \ \P(X_0=2)\big)\\&\qquad\begin{pmatrix}1/3&2/3\\3/4&1/4\end{pmatrix}^n\\&=\big(\P(X_0=1)\ \ \P(X_0=2)\big)\\&\qquad\begin{pmatrix}4/12&8/12\\9/12&3/12\end{pmatrix}^n\\&=\big(\P(X_0=1)\ \ \P(X_0=2)\big)\\&\qquad\left(\frac1{12}\right)^n\begin{pmatrix}4&8\\9&3\end{pmatrix}^n\\&=\left(\frac1{12}\right)^n\big(1/2\ \ 1/2\big)\begin{pmatrix}4&8\\9&3\end{pmatrix}^n\end{aligned}$$
Pour calculer $\begin{pmatrix}4&8\\9&3\end{pmatrix}^n$ pour tout $n\in\N$, on peut chercher à diagonaliser la matrice $A=\begin{pmatrix}4&8\\9&3\end{pmatrix}$.
On commence par calculer le spectre de $A$.
Pour tout $\lambda\in\R$ :
$$\begin{aligned}&\lambda\in\Sp(A)\\\Leftrightarrow\ &A-\lambda I_2\text{ non inversible}\\\Leftrightarrow\ &\begin{pmatrix}4-\lambda&8\\9&3-\lambda\end{pmatrix}\text{ non inversible}\\\underset{(1)}{\Leftrightarrow}\ &(4-\lambda)(3-\lambda)-9\times8=0\\\Leftrightarrow\ &12-7\lambda+\lambda^2-72=0\\\Leftrightarrow\ &\lambda^2-7\lambda-60=0\\\Leftrightarrow\ &\lambda^2-(12+(-5))\lambda+12\times(-5)=0\\\Leftrightarrow\ &(\lambda-12)(\lambda+5)=0\\\Leftrightarrow\ &\lambda\in\{12\,;-5\}\end{aligned}$$
$(1)$ : d'après la caractérisation de l'inversibilité des matrices carrées d'ordre 2 par le déterminant

Ainsi, $\Sp(A)=\{12\,;-5\}$.
$A$ est une matrice carrée d'ordre 2 et possède deux valeurs propres distinctes : $12$ et $-5$.
Donc, par théorème (condition suffisante de diagonalisabilité (**(HP) ?** à savoir redémontrer localement), $A$ est diagonalisable.
Des calculs routiniers non détaillés ici (le faire à titre d'exercice) nous donnent :
$$\begin{gathered}E_{12}(A)=\Vect\left(\begin{pmatrix}1\\1\end{pmatrix}\right)\ \text{ et}\\E_{-5}(A)=\Vect\left(\begin{pmatrix}-8\\9\end{pmatrix}\right)\end{gathered}$$
On en déduit que les familles $\left(\begin{pmatrix}1\\1\end{pmatrix}\right)$ et $\left(\begin{pmatrix}-8\\9\end{pmatrix}\right)$ respectivement libres dans $E_{12}(A)$ et $E_{-5}(A)$ en tant que familles réduites à un vecteur non nul constituent respectivement une base de $E_{12}(A)$ et de $E_{-5}(A)$.
$A$ étant une matrice diagonalisable carrée d'ordre 2, une base de $\mathcal{M}_{2,1}(\R)$ constituée de vecteurs propres de $A$ est obtenue en concaténant les bases des sous-espaces propres précédemment explicitées.
Ainsi, si on pose $P=\begin{pmatrix}1&-8\\1&9\end{pmatrix}$ et $D=\begin{pmatrix}12&0\\0&-5\end{pmatrix}$, alors $P$ est un inversible en tant que matrice de passage de la base canonique de $\mathcal{M}_{2,1}(\R)$ à la base propre précédemment explicitée et, par théorème :
$$A=PDP^{-1}$$
A l'aide d'un raisonnement par récurrence routinier non détaillé ici, on montre alors que :
$$\begin{aligned}\forall n\in\N,\ A^n&=PD^nP^{-1}\\&=P\begin{pmatrix}12^n&0\\0&(-5)^n\end{pmatrix}P^{-1}\end{aligned}$$
En vertu de ce qui précède, nous avons donc :
$$\begin{aligned}&\forall n\in\N,\ \big(\P(X_n=1)\ \ \P(X_n=2)\big)\\&=\frac1{12^n}\big(1/2\ \ 1/2\big)\begin{pmatrix}1&-8\\1&9\end{pmatrix}\\&\qquad\begin{pmatrix}12^n&0\\0&(-5)^n\end{pmatrix}\begin{pmatrix}1&-8\\1&9\end{pmatrix}^{-1}\end{aligned}$$
Des calculs non détaillés donnent alors :
$$\begin{aligned}&\forall n\in\N,\\&\big(\P(X_n=1)\ \ \P(X_n=2)\big)=(u_n\ \ v_n)\end{aligned}$$
où :
$$\begin{gathered}u_n=\frac9{17}-\frac1{34}\left(-\frac5{12}\right)^n\ \text{ et}\\v_n=\frac8{17}+\frac1{34}\left(-\frac5{12}\right)^n\end{gathered}$$
On en déduit que :
[[pour tout $n\in\N$, la loi de $X_n$ nous est donnée par $X_n(\Omega)=\{1;2\}$ :
$$\P(X_n=1)=\frac9{17}-\frac1{34}\left(-\frac5{12}\right)^n$$
$$\P(X_n=2)=\frac8{17}+\frac1{34}\left(-\frac5{12}\right)^n$$]]`,
    },
    {
      id: 'loi-stationnaire-chaine-markov',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Déterminer les lois stationnaires d\'une chaîne de Markov',
      motsCles: ['loi stationnaire', 'état stable', 'état probabiliste stable', 'chaîne de Markov', 'graphe probabiliste', 'matrice de transition', 'V=VM'],
      source: 'Exemple 53',
      corps: String.raw`!! **Exemple 53 :** 1) Déterminer les lois stationnaires (ou états (probabilistes) stables) de toute chaîne de Markov associée au graphe probabiliste dont une représentation graphique planaire est :
@@img/graphe-markov-exemple-53.png|Graphe probabiliste à deux sommets 1 et 2 : boucle 1/3 sur 1, de 1 vers 2 : 2/3, de 2 vers 1 : 3/4, boucle 1/4 sur 2.@@

Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à tout graphe probabiliste dont une représentation est proposée dans l'énoncé.
Alors $(X_n)_{n\in\N}$ est une chaîne de Markov associée à la matrice de transition $M$ définie par $M=\begin{pmatrix}1/3&2/3\\3/4&1/4\end{pmatrix}$

On a : $M\in M_2(\R)$
Soit $V=(v_1\ v_2)\in M_{1,2}(\R)$
Alors $V$ est une loi stationnaire (état probabiliste stable) de $(X_n)_{n\in\N}$
$$\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_1+v_2=1\\V=VM\end{cases}\qquad(\Delta)$$

Or :
$$\begin{aligned}&V=VM\\\Longleftrightarrow\ &(v_1\ v_2)=(v_1\ v_2)\begin{pmatrix}1/3&2/3\\3/4&1/4\end{pmatrix}\\\Longleftrightarrow\ &(v_1\ v_2)\\&=\bigl(v_1(1/3)+v_2(3/4)\\&\qquad v_1(2/3)+v_2(1/4)\bigr)\\\Longleftrightarrow\ &(v_1\ v_2)\\&=\left(\frac{1}{3}v_1+\frac{3}{4}v_2\ \ \frac{2}{3}v_1+\frac{1}{4}v_2\right)\\\Longleftrightarrow\ &\begin{cases}v_1=\frac{1}{3}v_1+\frac{3}{4}v_2\\v_2=\frac{2}{3}v_1+\frac{1}{4}v_2\end{cases}\\\Longleftrightarrow\ &\begin{cases}-\frac{2}{3}v_1+\frac{3}{4}v_2=0\\\frac{2}{3}v_1-\frac{3}{4}v_2=0\end{cases}\\\Longleftrightarrow\ &\begin{cases}-\frac{2}{3}v_1+\frac{3}{4}v_2=0\\0=0\end{cases}\\&\qquad L_2\leftarrow L_2+L_1\\\Longleftrightarrow\ &\frac{2}{3}v_1=\frac{3}{4}v_2\\\Longleftrightarrow\ & v_1=\frac{9}{8}v_2\end{aligned}$$

Ainsi d'après $(\Delta)$,
$V$ est une loi stationnaire (état probabiliste stable) de $(X_n)_{n\in\N}$
$$\begin{aligned}&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_1+v_2=1\\v_1=\frac{9}{8}v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\\frac{9}{8}v_2+v_2=1\\v_1=\frac{9}{8}v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\\frac{17}{8}v_2=1\\v_1=\frac{9}{8}v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_2=\frac{8}{17}\\v_1=\frac{9}{8}v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_2=\frac{8}{17}\\v_1=\frac{9}{17}\end{cases}\\&\underset{(1)}{\text{ssi}}\quad\begin{cases}v_1=\frac{9}{17}\\v_2=\frac{8}{17}\end{cases}\\&\text{ssi}\quad V=\left(\frac{9}{17}\ \frac{8}{17}\right)\end{aligned}$$
$(1)$ : car $\frac{8}{17}\geqslant0$, $\frac{9}{17}\geqslant0$

Ainsi [[$(X_n)_{n\in\N}$ possède une unique loi stationnaire ; il s'agit de $\left(\frac{9}{17},\frac{8}{17}\right)$]], et ce pour toute chaîne de Markov $(X_n)_{n\in\N}$ associée à tout graphe probabiliste dont une représentation graphique est donnée dans l'énoncé.`,
    },
    {
      id: 'loi-stationnaire-noyau-transposee',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Déterminer les lois stationnaires à partir de $\\ker({}^tM-I_3)$',
      motsCles: ['loi stationnaire', 'état stable', 'état probabiliste stable', 'chaîne de Markov', 'matrice de transition', 'transposée', 'transposition', 'noyau', 'ker', 'Vect', 'V=VM'],
      source: 'Exemple 54',
      corps: String.raw`!! **Exemple 54 :** On suppose que la matrice de transition $M$ associée à une chaîne de Markov $(X_n)_{n\in\N}$ est une matrice carrée d'ordre 3 vérifiant :
$$\ker\left({}^tM-I_3\right)=\Vect\left(\begin{pmatrix}1\\2\\3\end{pmatrix}\right)$$
Déterminer une loi stationnaire (ie un état (probabiliste) stable) associée à la chaîne de Markov $(X_n)_{n\in\N}$.

Déterminons toutes les lois stationnaires (état (probabiliste) stable) de la chaîne de Markov $(X_n)_{n\in\N}$

On a $M\in M_3(\R)$
$(X_n)_{n\in\N}$ est une chaîne de Markov associée à $M$
Soit $V=(v_1\ v_2\ v_3)\in M_{1,3}(\R)$
Alors
$V$ est une loi stationnaire (état (probabiliste) stable) de la chaîne de Markov $(X_n)_{n\in\N}$
$$\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_1+v_2+v_3=1\\V=VM\end{cases}$$

Or
$$\begin{aligned}&V=VM\\\underset{(1)}{\Longleftrightarrow}\ &{}^tV={}^t(VM)\\\underset{(2)}{\Longleftrightarrow}\ &{}^tV={}^tM\,{}^tV\\\Longleftrightarrow\ &{}^tM\,{}^tV-{}^tV=0\\\underset{(3)}{\Longleftrightarrow}\ &\left({}^tM-I_N\right){}^tV=0\\\underset{(4)}{\Longleftrightarrow}\ &{}^tV\in\ker\left({}^tM-I_N\right)\\\underset{(5)}{\Longleftrightarrow}\ &{}^tV\in\Vect\left(\begin{pmatrix}1\\2\\3\end{pmatrix}\right)\\\underset{(6)}{\Longleftrightarrow}\ &\exists\lambda\in\R,\ {}^tV=\lambda\begin{pmatrix}1\\2\\3\end{pmatrix}\\\underset{(1\text{bis})}{\Longleftrightarrow}\ &\exists\lambda\in\R,\ {}^t\left({}^tV\right)={}^t\left(\lambda\begin{pmatrix}1\\2\\3\end{pmatrix}\right)\\\underset{(7)}{\Longleftrightarrow}\ &\exists\lambda\in\R,\ V=\lambda(1\ 2\ 3)\\\Longleftrightarrow\ &\exists\lambda\in\R,\ V=(\lambda\ 2\lambda\ 3\lambda)\\\Longleftrightarrow\ &\exists\lambda\in\R,\ (v_1\ v_2\ v_3)=(\lambda\ 2\lambda\ 3\lambda)\\\Longleftrightarrow\ &\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\end{cases}\end{aligned}$$
$(1)$ : la transposition réalise une bijection de $M_{1,N}(\R)$ sur $M_{N,1}(\R)$
$(2)$ : propriété de la transposition.
$(3)$ : par distributivité du produit matriciel sur l'addition matricielle, $\left({}^tV\in M_{N,1}(\R)\right)$
$(4)$ : par déf. de $\ker\left({}^tM-I_N\right)$
$(5)$ : d'après l'énoncé $\ker\left({}^tM-I_N\right)=\Vect\left(\begin{pmatrix}1\\2\\3\end{pmatrix}\right)$
$(6)$ : par déf. de « $\Vect$ »
$(1\text{bis})$ : la transposition réalise une injection de $M_{N,1}(\R)$ dans $M_{1,N}(\R)$
$(7)$ : par propriété de la transposition (dont le caractère involutif)

Donc,
$V$ est une loi stationnaire (état (probabiliste) stable) de la chaîne de Markov $(X_n)_{n\in\N}$
$$\begin{aligned}&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_1+v_2+v_3=1\\\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\end{cases}\end{cases}\\&\text{ssi}\quad\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\\v_1+v_2+v_3=1\\v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\end{cases}\\&\text{ssi}\quad\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\\\lambda+2\lambda+3\lambda=1\\v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\end{cases}\\&\text{ssi}\quad\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\\6\lambda=1\\v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\end{cases}\\&\underset{(1)}{\text{ssi}}\quad\exists\lambda\in\R,\ \begin{cases}v_1=\lambda\\v_2=2\lambda\\v_3=3\lambda\\\lambda=\frac{1}{6}\\v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\end{cases}\\&\underset{(2)}{\text{ssi}}\quad\begin{cases}v_1=\frac{1}{6}\\v_2=\frac{2}{6}\\v_3=\frac{3}{6}\\v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\end{cases}\\&\underset{(3)}{\text{ssi}}\quad\begin{cases}v_1=\frac{1}{6}\\v_2=\frac{2}{6}\\v_3=\frac{3}{6}\end{cases}\\&\text{ssi}\quad V=\left(\frac{1}{6}\ \frac{2}{6}\ \frac{3}{6}\right)\end{aligned}$$
$(1)$ : car $6\neq0$
$(2)$ : se montre en toute rigueur par double implication.
$(3)$ : $\frac{1}{6}\geqslant0$, $\frac{2}{6}\geqslant0$, $\frac{3}{6}\geqslant0$

Donc [[$(X_n)_{n\in\N}$ possède une unique loi stationnaire : $\left(\frac{1}{6}\ \frac{2}{6}\ \frac{3}{6}\right)$]]`,
    },
    {
      id: 'infinite-lois-stationnaires-markov',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Déterminer les lois stationnaires quand il y en a une infinité',
      motsCles: ['loi stationnaire', 'état stable', 'état probabiliste stable', 'chaîne de Markov', 'matrice de transition', 'infinité', 'infini non dénombrable', 'injection', 'V=VM'],
      source: 'Exemple 55',
      corps: String.raw`!! **Exemple 55 :** Considérons une chaîne de Markov $(X_n)_{n\in\N}$ dont la matrice de transition est la matrice $M$ définie par :
$$M=\begin{pmatrix}1/2&1/2&0\\1/2&1/2&0\\0&0&1\end{pmatrix}$$
Déterminer les lois stationnaires de $(X_n)_{n\in\N}$.

On a $M\in M_3(\R)$
Soit $V=(v_1\ v_2\ v_3)\in M_{1,3}(\R)$
Alors
$V$ est une loi stationnaire (état (probabiliste) stable) de la chaîne de Markov $(X_n)_{n\in\N}$
$$\underset{(1)}{\text{ssi}}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_1+v_2+v_3=1\\V=VM\end{cases}$$
$(1)$ : $(X_n)_{n\in\N}$ est une chaîne de Markov associée à $M$

Or
$$\begin{aligned}&V=VM\\\Longleftrightarrow\ &(v_1\ v_2\ v_3)\\&=(v_1\ v_2\ v_3)\begin{pmatrix}1/2&1/2&0\\1/2&1/2&0\\0&0&1\end{pmatrix}\\\Longleftrightarrow\ &(v_1\ v_2\ v_3)\\&=\left(\frac{v_1}{2}+\frac{v_2}{2}\ \ \frac{v_1}{2}+\frac{v_2}{2}\ \ v_3\right)\\\Longleftrightarrow\ &\begin{cases}v_1=\frac{v_1}{2}+\frac{v_2}{2}\\v_2=\frac{v_1}{2}+\frac{v_2}{2}\\v_3=v_3\end{cases}\\\Longleftrightarrow\ &\begin{cases}v_1=\frac{1}{2}v_1+\frac{1}{2}v_2\\v_2=\frac{1}{2}v_1+\frac{1}{2}v_2\end{cases}\\\Longleftrightarrow\ &\begin{cases}-\frac{1}{2}v_1+\frac{1}{2}v_2=0\\\frac{1}{2}v_1-\frac{1}{2}v_2=0\end{cases}\\\Longleftrightarrow\ &\begin{cases}-\frac{1}{2}v_1+\frac{1}{2}v_2=0\\0=0\end{cases}\\&\qquad L_2\leftarrow L_2+L_1\\\Longleftrightarrow\ &-\frac{1}{2}v_1+\frac{1}{2}v_2=0\\\Longleftrightarrow\ &-v_1+v_2=0\\&\qquad L_2\leftarrow2L_2\ \left(\frac{1}{2}\in\R^*\right)\\\Longleftrightarrow\ &v_1=v_2\end{aligned}$$

Alors, d'après les équivalences précédentes,
$V$ est une loi stationnaire (état (probabiliste) stable) de $(X_n)_{n\in\N}$
$$\begin{aligned}&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_1+v_2+v_3=1\\v_1=v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_2+v_2+v_3=1\\v_1=v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_3\geqslant0\\v_3=1-2v_2\\v_1=v_2\end{cases}\\&\text{ssi}\quad\begin{cases}v_2\geqslant0\\1-2v_2\geqslant0\\v_3=1-2v_2\\v_1=v_2\end{cases}\\&\text{ssi}\quad\begin{cases}0\leqslant v_2\leqslant\frac{1}{2}\\v_3=1-2v_2\\v_1=v_2\end{cases}\end{aligned}$$

Ainsi [[l'ensemble des lois stationnaires de la chaîne de Markov $(X_n)_{n\in\N}$ est $\left\{(v_2\ v_2\ 1-2v_2),\ v_2\in\left[0,\frac{1}{2}\right]\right\}$]]

On montre que $v_2\longmapsto(v_2\ v_2\ 1-2v_2)$ est une injection de $\left[0,\frac{1}{2}\right]$ dans l'ensemble des lois stationnaires de $(X_n)_{n\in\N}$.
Comme $\left[0,\frac{1}{2}\right]$ est infini non dénombrable, l'ensemble des lois stationnaires de $(X_n)_{n\in\N}$ est infini non dénombrable.`,
    },
    {
      id: 'chaine-markov-non-convergente',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Montrer qu\'une chaîne de Markov n\'est pas convergente',
      motsCles: ['chaîne de Markov', 'convergente', 'non convergente', 'convergence', 'absurde', 'suites extraites', 'X_{2n}', 'X_{2n+1}', 'V_n=V_0M^n', 'loi stationnaire', 'unicité de la limite'],
      source: 'Exemple 60 (corrigé du professeur)',
      corps: String.raw`!! **Exemple 60 :** Soit $(a,b)\in[0,1]^2$.
On suppose que $a+b=1$ et $a\neq b$.
Soit $(X_n)_{n\in\N}$ une chaîne de Markov dont la matrice de transition est la matrice :
$$M=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$
On suppose que la loi initiale nous est donnée par : $V_0=(a\ b)$.
1. Déterminer l'ensemble des lois stationnaires de la chaîne de Markov $(X_n)_{n\in\N}$.
2. Montrer que la chaîne de Markov $(X_n)_{n\in\N}$ n'est pas convergente.

1) Par hypothèse, $M=\begin{pmatrix}0&1\\1&0\end{pmatrix}$.
Donc, $M\in M_2(\R)$.
Par hypothèse, $(X_n)_{n\in\N}$ est une chaîne de Markov associée à $M$.
Soit $V=(v_1\ v_2)\in M_{1,2}(\R)$.
$V$ est une loi stationnaire (état (probabiliste) stable) de $(X_n)_{n\in\N}$
$$\text{si et seulement si}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_1+v_2=1\\V=VM\end{cases}$$

Or,
$$\begin{aligned}&V=VM\\\Longleftrightarrow\ &(v_1\ v_2)=(v_1\ v_2)\begin{pmatrix}0&1\\1&0\end{pmatrix}\\\Longleftrightarrow\ &(v_1\ v_2)=(v_2\ v_1)\\\Longleftrightarrow\ &\begin{cases}v_1=v_2\\v_2=v_1\end{cases}\\\Longleftrightarrow\ &v_1=v_2\end{aligned}$$

Donc, $V$ est une loi stationnaire (état (probabiliste) stable) de $(X_n)_{n\in\N}$
$$\begin{aligned}&\text{si et seulement si}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_1+v_2=1\\v_1=v_2\end{cases}\\&\text{si et seulement si}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_2+v_2=1\\v_1=v_2\end{cases}\\&\text{si et seulement si}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\2v_2=1\\v_1=v_2\end{cases}\\&\underset{(1)}{\text{si et seulement si}}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_2=\frac{1}{2}\\v_1=v_2\end{cases}\\&\text{si et seulement si}\quad\begin{cases}v_1\geqslant0\\v_2\geqslant0\\v_2=\frac{1}{2}\\v_1=\frac{1}{2}\end{cases}\\&\underset{(2)}{\text{si et seulement si}}\quad\begin{cases}v_1=\frac{1}{2}\\v_2=\frac{1}{2}\end{cases}\\&\text{si et seulement si}\quad V=\left(\frac{1}{2}\ \frac{1}{2}\right)\end{aligned}$$
$(1)$ car : $2\neq0$.
$(2)$ : car $\frac{1}{2}\geqslant0$.

Ainsi, [[$(X_n)_{n\in\N}$ possède une unique loi stationnaire (état (probabiliste) stable) : $\left(\frac{1}{2}\ \frac{1}{2}\right)$.]]

2) __Raisonnons par l'absurde__ et supposons que la chaîne de Markov $(X_n)_{n\in\N}$ est convergente.
Posons, pour tout $n\in\N$, $V_n=\bigl(\P(X_n=1)\ \ \P(X_n=2)\bigr)$
($(X_n)_{n\in\N}$ étant une chaîne de Markov associée à une matrice (stochastique) carrée d'ordre 2, nous pouvons supposer par défaut conformément au programme officiel : $\forall n\in\N$, $X_n(\Omega)\subset\{1;2\}$)
Par définition de la convergence de la chaîne de Markov $(X_n)_{n\in\N}$, la suite de matrices-lignes $(V_n)_{n\in\N}$ est convergente.
Donc, par définition de la convergence d'une suite de matrices-lignes (de taille 2), on dispose de $(\ell_1,\ell_2)\in\R^2$ tel que :
$$\begin{cases}\lim\limits_{n\to+\infty}\P(X_n=1)=\ell_1\\\lim\limits_{n\to+\infty}\P(X_n=2)=\ell_2\end{cases}$$
Donc, en particulier, $\lim\limits_{n\to+\infty}\P(X_n=1)=\ell_1$
Donc, par théorème,
$$\begin{cases}\lim\limits_{n\to+\infty}\P(X_{2n}=1)=\ell_1\\\lim\limits_{n\to+\infty}\P(X_{2n+1}=1)=\ell_1\end{cases}\qquad(A)$$

Or, par théorème ($M$ étant la matrice de transition associée à $(X_n)_{n\in\N}$)
$$\forall n\in\N,\quad V_n=V_0M^n$$
Or, $\forall n\in\N$, $(2n,2n+1)\in\N^2$
Donc :
$$\begin{aligned}\forall n\in\N,\quad&V_{2n}=V_0M^{2n}\\\text{et }&V_{2n+1}=V_0M^{2n+1}\qquad(*)\end{aligned}$$

Or : $\forall n\in\N$,
$$\begin{aligned}M^{2n}&=\left(M^2\right)^n\\&=\left(\begin{pmatrix}0&1\\1&0\end{pmatrix}^2\right)^n\\&=\begin{pmatrix}1&0\\0&1\end{pmatrix}^n\\&\underset{(1)}{=}\begin{pmatrix}1^n&0\\0&1^n\end{pmatrix}\\&=\begin{pmatrix}1&0\\0&1\end{pmatrix}\\&=I_2\end{aligned}$$
$(1)$ par théorème (puissances d'une matrice diagonale)

Donc, $\forall n\in\N$,
$$\begin{aligned}M^{2n+1}&\underset{(1)}{=}M^{2n}M^1\\&=I_2M\\&\underset{(2)}{=}M\end{aligned}$$
$(1)$ : $\forall n\in\N$, $(2n,1)\in\N^2$
$(2)$ : par neutralité de $I_2$ pour le produit matriciel

Ainsi, d'après $(*)$ : $\forall n\in\N$,
$$\begin{aligned}V_{2n}&=V_0I_2\\&=V_0\\&=(a\ b)\end{aligned}$$
et
$$\begin{aligned}V_{2n+1}&=V_0M\\&=(a\ b)\begin{pmatrix}0&1\\1&0\end{pmatrix}\\&=(b\ a)\end{aligned}$$
Donc, $\forall n\in\N$,
$$\begin{cases}\bigl(\P(X_{2n}=1)\ \P(X_{2n}=2)\bigr)=(a\ b)\\\bigl(\P(X_{2n+1}=1)\ \P(X_{2n+1}=2)\bigr)=(b\ a)\end{cases}$$
Donc, $\forall n\in\N$, $\begin{cases}\P(X_{2n}=1)=a\\\P(X_{2n+1}=1)=b\end{cases}$

Or, $\begin{cases}\lim\limits_{n\to+\infty}a=a\\\lim\limits_{n\to+\infty}b=b\end{cases}$
Donc,
$$\begin{cases}\lim\limits_{n\to+\infty}\P(X_{2n}=1)=a\\\lim\limits_{n\to+\infty}\P(X_{2n+1}=1)=b\end{cases}\qquad(B)$$
Donc, d'après $(A)$ et $(B)$ (par unicité de la limite d'une suite réelle convergente) $\begin{cases}\ell_1=a\\\ell_1=b\end{cases}$
Donc, $a=b$
Or, par hypothèse, $a\neq b$.
Nous avons donc obtenu une contradiction.
Donc, [[la chaîne de Markov $(X_n)_{n\in\N}$ n'est pas convergente.]]

__Remarque__ : une démarche était envisageable ici !!
(je reprends les notations)
On a : $\forall n\in\N$, $V_n=V_0M^n$ par théorème.
On montre que $M$ est diagonalisable et on diagonalise $M$.
On en déduit, pour tout $n\in\N$, une expression explicite de $V_n$.
On en déduit, pour tout $n\in\N$, une expression explicite de $\P(X_n=1)$.
(on montre que l'on dispose de $(\alpha,\beta)\in(\R^*)^2$ tel que : $\forall n\in\N$, $\P(X_n=1)=\alpha(-1)^n+\beta$)
On en déduit que la suite réelle $\bigl(\P(X_n=1)\bigr)_{n\in\N}$ ne converge pas.
On en déduit que la suite de matrices-lignes $(V_n)_{n\in\N}$ ne converge pas.
On en déduit que la chaîne de Markov $(X_n)_{n\in\N}$ ne converge pas`,
    },
    {
      id: 'markov-ordre-2-matrice-transition',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Écrire la matrice de transition d\'un graphe probabiliste d\'ordre 2',
      motsCles: ['chaîne de Markov', 'graphe probabiliste', 'ordre 2', 'matrice de transition', 'stochastique', 'paramétrer', 'V_n'],
      source: 'Cours, chapitre 6, 6.4',
      corps: String.raw`Soit $\mathcal{G}=(\mathcal{S},\mathcal{A},p)$ un graphe probabiliste d'ordre 2.
On suppose que $\mathcal{S}=\ent{1}{2}$.
Soit $M$ la matrice de transition associée à $\mathcal{G}$.
Alors, $M$ est stochastique et carrée d'ordre 2.
Donc, on dispose de $(a,b,c,d)\in\R^4$ tel que :
$$M=\begin{pmatrix}a&b\\c&d\end{pmatrix}$$
$$\text{et }a+b=1\text{ et }c+d=1$$
$$\text{et }a\geqslant0\text{ et }b\geqslant0\text{ et }c\geqslant0\text{ et }d\geqslant0$$
Donc :
$$M=\begin{pmatrix}a&1-a\\c&1-c\end{pmatrix}\quad\text{et}\quad(a,c)\in[0,1]^2$$
Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.
Pour tout $n\in\N$, on note $V_n$ la matrice ligne de taille 2 définie par :
$$V_n=\bigl(\P(X_n=1)\ \ \P(X_n=2)\bigr)$$`,
    },
    {
      id: 'markov-convergence-m2-egal-m',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Montrer qu\'une chaîne de Markov est convergente quand $M^2=M$',
      motsCles: ['chaîne de Markov', 'convergente', 'convergence', 'M^2=M', 'récurrence', 'V_n=V_0M^n', 'suite constante', 'ordre 2'],
      source: 'Cours, chapitre 6, 6.4 (1er cas, 1er sous-cas)',
      corps: String.raw`Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.
Pour tout $n\in\N$, on note $V_n$ la matrice ligne de taille 2 définie par :
$$V_n=\bigl(\P(X_n=1)\ \ \P(X_n=2)\bigr)$$

!! • **1er cas** : $a=0$ — * **1er sous-cas** : $c=0$

Alors,
$$M=\begin{pmatrix}0&1\\0&1\end{pmatrix}$$

Un calcul immédiat (non détaillé ici) nous donne que :
[[$(X_n)_{n\in\N}$ possède une unique loi stationnaire qui est $(0\ \ 1)$.]]
De plus, $M^2=M$.
Donc, à l'aide d'un raisonnement par récurrence immédiat (non détaillé ici), on montre que, pour tout $n\in\N^*$ $M^n=M$.
Ainsi, $\forall n\in\N^*$, $V_n=V_0M^n=V_0M$.
Ainsi, [[la chaîne de Markov $(X_n)_{n\in\N}$ est convergente]] (la suite $(V_n)_{n\in\N^*}$ est même constante).`,
    },
    {
      id: 'markov-convergence-m2-egal-i2',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Étudier la convergence d\'une chaîne de Markov quand $M^2=I_2$, selon la loi initiale',
      motsCles: ['chaîne de Markov', 'convergente', 'non convergente', 'convergence', 'M^2=I_2', 'loi initiale', 'disjonction des cas', 'X_{2n}', 'X_{2n+1}', 'suites extraites', 'ordre 2'],
      source: 'Cours, chapitre 6, 6.4 (1er cas, 2ème sous-cas)',
      corps: String.raw`Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.
Pour tout $n\in\N$, on note $V_n$ la matrice ligne de taille 2 définie par :
$$V_n=\bigl(\P(X_n=1)\ \ \P(X_n=2)\bigr)$$

!! • **1er cas** : $a=0$ — * **2ème sous-cas** : $c=1$

Alors,
$$M=\begin{pmatrix}0&1\\1&0\end{pmatrix}$$

Un calcul immédiat (non détaillé ici) nous donne que :
[[$(X_n)_{n\in\N}$ possède une unique loi stationnaire qui est $(1/2\ \ 1/2)$.]]
Or, $M^2=I_2$.
Donc, pour tout $n\in\N$, $M^{2n}=I_2$ et $M^{2n+1}=M$.
Or, pour tout $n\in\N$, $V_n=V_0M^n$.
Donc, pour tout $n\in\N$, $V_{2n}=V_0$ et $V_{2n+1}=V_0M$.
Or, $V_0\in M_{1,2}(\R)$.
Donc, on dispose de $(x_0,y_0)\in\R^2$ tel que $V_0=(x_0\ \ y_0)$
Donc, pour tout $n\in\N$, $V_{2n}=(x_0\ \ y_0)$ et $V_{2n+1}=(y_0\ \ x_0)$.
Raisonnons par disjonction des cas :

!! $\triangleleft$ **1er sous-sous-cas** : $x_0=y_0$.

Alors, pour tout $n\in\N$, $V_{2n}=V_{2n+1}=V_0$.
Donc, pour tout $n\in\N$, $V_n=V_0$.
Ainsi, [[la chaîne de Markov $(X_n)_{n\in\N}$ est convergente]] (la suite $(V_n)_{n\in\N^*}$ est même constante).

!! $\triangleleft$ **2ème sous-sous-cas** : $x_0\neq y_0$.

On a : pour tout $n\in\N$, $V_{2n}=(x_0\ \ y_0)$ et $V_{2n+1}=(y_0\ \ x_0)$.
De plus, pour tout $n\in\N$, $\P(X_{2n}=1)=x_0$ et $\P(X_{2n+1}=1)=y_0$.
Donc, $\lim\limits_{n\to+\infty}\P(X_{2n}=1)=x_0$ et $\lim\limits_{n\to+\infty}\P(X_{2n+1}=1)=y_0$.
Donc, $\lim\limits_{n\to+\infty}\P(X_{2n}=1)\neq\lim\limits_{n\to+\infty}\P(X_{2n+1}=1)$.
Donc, par théorème, la suite $\bigl(\P(X_n=1)\bigr)_{n\in\N}$ ne converge pas.
Donc, la suite $(V_n)_{n\in\N}$ ne converge pas.
Donc, [[la chaîne de Markov $(X_n)_{n\in\N}$ n'est pas convergente.]]`,
    },
    {
      id: 'markov-convergence-diagonalisable',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Montrer qu\'une chaîne de Markov est convergente : $M$ diagonalisable et $-1\\notin\\Sp(M)$',
      motsCles: ['chaîne de Markov', 'convergente', 'convergence', 'diagonalisable', 'valeur propre', 'spectre', '-1', 'matrice triangulaire', 'valeurs propres distinctes', 'ordre 2', 'condition suffisante'],
      source: 'Cours, chapitre 6, 6.4 (2ème cas, 3ème sous-cas)',
      corps: String.raw`Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.

!! • **2ème cas** : $a=1$ — * **3ème sous-cas** : $c\in\,]0,1[$

Alors,
$$M=\begin{pmatrix}1&0\\c&1-c\end{pmatrix}$$

Un calcul immédiat (non détaillé ici) nous donne que :
[[$(X_n)_{n\in\N}$ possède une unique loi stationnaire qui est $(1\ \ 0)$.]]
$M$ est une matrice triangulaire dont les coefficients diagonaux sont $1$ et $1-c$.
Donc, par théorème, $\Sp(M)=\{1;1-c\}$.
De plus, $c\neq0$.
Donc, $1-c\neq1$.
Donc, $M$ est une matrice carrée d'ordre 2 possédant 2 valeurs propres distinctes.
Donc, par théorème, $M$ est diagonalisable.
De plus, $1\neq-1$ et $1-c\neq-1$ (car $c<1$).
Donc, $M$ est diagonalisable et $-1\notin\Sp(M)$.
Donc, par théorème, [[la chaine de Markov est convergente.]]`,
    },
    {
      id: 'markov-convergence-coefficients-positifs',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Montrer qu\'une chaîne de Markov est convergente : coefficients de $M$ strictement positifs',
      motsCles: ['chaîne de Markov', 'convergente', 'convergence', 'coefficients strictement positifs', 'ordre 2', 'condition suffisante'],
      source: 'Cours, chapitre 6, 6.4 (3ème cas, 3ème sous-cas)',
      corps: String.raw`Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.

!! • **3ème cas** : $a\in\,]0,1[$ — * **3ème sous-cas** : $c\in\,]0,1[$

Alors,
$$M=\begin{pmatrix}a&1-a\\c&1-c\end{pmatrix}$$

Un calcul immédiat (non détaillé ici) nous donne que :
[[$(X_n)_{n\in\N}$ possède une unique loi stationnaire qui est $\bigl(c/(c+1-a)\ \ (1-a)/(c+1-a)\bigr)$.]]
De plus, $a>0$ et $1-a>0$ et $c>0$ et $1-c>0$.
Donc, tous les coefficients de $M$ sont strictement positifs.
Donc, par théorème, [[la chaîne de Markov $(X_n)_{n\in\N}$ est convergente.]]`,
    },
    {
      id: 'markov-limite-loi-stationnaire',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Limite d\'une chaîne de Markov convergente : l\'unique loi stationnaire',
      motsCles: ['chaîne de Markov', 'convergente', 'limite', 'loi stationnaire', 'unique', 'coefficients strictement positifs', 'suite de matrices-lignes'],
      source: 'Cours, chapitre 6, Exemple 59',
      corps: String.raw`!! **Exemple 59 :** On reprend l'exemple introductif.

Alors, la matrice de transition associée est la matrice $M=\begin{pmatrix}1/3&2/3\\3/4&1/4\end{pmatrix}$.
Ainsi, tous les coefficients de $M$ sont strictement positifs.
Donc, par théorème, [[la chaîne de Markov $(X_n)_{n\in\N}$ est convergente et la limite de la suite de matrices-lignes $(V_n)_{n\in\N}$, qui est la matrice-ligne $(9/17\ \ 8/17)$, définit l'unique loi stationnaire de $(X_n)_{n\in\N}$.]]`,
    },
    {
      id: 'markov-matrice-identite',
      ajoute: '2026-11-29',
      domaine: 'probabilites',
      chapitre: 'Chaînes de Markov',
      titre: 'Chaîne de Markov de matrice $I_2$ : lois stationnaires et convergence',
      motsCles: ['chaîne de Markov', 'matrice identité', 'I_2', 'loi stationnaire', 'toute loi', 'infinité', 'convergente', 'suite constante', 'ordre 2'],
      source: 'Cours, chapitre 6, 6.4 (2ème cas, 1er sous-cas)',
      corps: String.raw`Soit $(X_n)_{n\in\N}$ une chaîne de Markov associée à $M$.
Pour tout $n\in\N$, on note $V_n$ la matrice ligne de taille 2 définie par :
$$V_n=\bigl(\P(X_n=1)\ \ \P(X_n=2)\bigr)$$

!! • **2ème cas** : $a=1$ — * **1er sous-cas** : $c=0$

Alors,
$$M=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2$$

Pour tout $V\in M_{1,2}(\R)$, $V=VM$.
Ainsi, [[toute matrice ligne de taille 2 à coefficients positifs dont la somme des coefficients vaut 1 est une loi stationnaire de $(X_n)_{n\in\N}$.]]
Pour tout $n\in\N$, $M^n=I_2$.
Or, pour tout $n\in\N$, $V_n=V_0M^n$.
Donc, pour tout $n\in\N$, $V_n=V_0I_2=V_0$.
Donc, [[la chaîne de Markov $(X_n)_{n\in\N}$ est convergente]] (la suite $(V_n)_{n\in\N}$ est même constante).`,
    },
    {
      id: 'python-donnees-numpy',
      ajoute: '2026-11-20',
      domaine: 'informatique',
      chapitre: 'Simulation d’expériences aléatoires : le cas discret',
      titre: 'Importations et traitement des données',
      motsCles: ['python', 'numpy', 'import', 'np.array', 'list', 'np.sum', 'np.min', 'np.max', 'np.mean', 'count', 'occurrences', 'np.unique', 'return_counts', 'np.zeros', 'booléens'],
      source: 'TP 5',
      corps: String.raw`!! **Importations**

%%%
import numpy as np
import numpy.random as rd
import matplotlib.pyplot as plt
%%%

Alias imposés par le programme : %%np%%, %%rd%%, %%plt%%.

!! **Conversions**

%%np.array(L)%% : convertit la liste %%L%% en vecteur numpy.
%%np.array([1,5,-2])%% renvoie %%array([1, 5, -2])%%.

%%list(v)%% : convertit le vecteur numpy %%v%% en liste.
%%list(np.array([1,5,-2]))%% renvoie %%[1, 5, -2]%%.

%%np.zeros(N)%% : vecteur numpy de %%N%% zéros, à remplir ensuite.

!! **Somme, minimum, maximum, moyenne**

Avec %%A = np.array([1,2,3,4])%% :
%%np.sum(A)%% renvoie %%10%% : somme des coefficients.
%%np.min(A)%% renvoie %%1%% : plus petit coefficient.
%%np.max(A)%% renvoie %%4%% : plus grand coefficient.
%%np.mean(A)%% renvoie %%2.5%% : moyenne des coefficients.

!! **Compter**

%%L.count(a)%% : nombre de fois que %%a%% figure dans la liste %%L%%.
Avec %%L = [0,1,2,3,5,3,3]%% : %%L.count(3)%% renvoie %%3%%, %%L.count(4)%% renvoie %%0%%.

%%np.sum(test)%% : nombre de coefficients d'un vecteur numpy qui vérifient le test (chaque %%True%% compte pour 1).
Avec %%A = np.array([1,2,3,4])%% : %%np.sum(A >= 3)%% renvoie %%2%%, %%np.sum(A == A**2)%% renvoie %%1%%.
%%np.sum(v == a)%% : nombre d'occurrences de %%a%% dans %%v%%.

%%np.mean(test)%% : proportion des coefficients qui vérifient le test.
%%np.mean(ech <= x)%% : fréquence des valeurs de %%ech%% inférieures ou égales à %%x%%.

!! **Valeurs distinctes et effectifs** (hors programme)

Avec %%v = np.array([1,1,2,2,1,2,3,1,4,0])%% :
%%np.unique(v)%% renvoie %%array([0, 1, 2, 3, 4])%% : valeurs distinctes, dans l'ordre croissant.
%%(M,E) = np.unique(v, return_counts=True)%% : %%M%% reçoit %%array([0, 1, 2, 3, 4])%% et %%E%% reçoit %%array([1, 4, 3, 1, 1])%%, le nombre d'occurrences de chaque valeur.
Hors programme : savoir la reprogrammer.`,
    },
    {
      id: 'python-diagramme-batons',
      ajoute: '2026-11-20',
      domaine: 'informatique',
      chapitre: 'Simulation d’expériences aléatoires : le cas discret',
      titre: 'Diagramme en bâtons',
      motsCles: ['python', 'matplotlib', 'plt.bar', 'plt.show', 'diagramme en bâtons', 'effectifs', 'fréquences', 'np.unique'],
      source: 'TP 5',
      corps: String.raw`!! **Effectifs**

%%%
(M,E) = np.unique(v, return_counts=True)
plt.bar(M,E)
plt.show()
%%%

%%plt.bar(M,E)%% : trace un bâton de hauteur %%E[i]%% au-dessus de chaque valeur %%M[i]%%.
%%plt.show()%% : affiche la figure.

!! **Fréquences**

%%%
(M,E) = np.unique(v, return_counts=True)
plt.bar(M,E/np.sum(E))
plt.show()
%%%

%%E/np.sum(E)%% : effectifs divisés par l'effectif total, donc les fréquences.
Avec %%v = np.array([1,1,2,2,1,2,3,1,4,0])%%, le bâton d'abscisse %%1%% a pour hauteur %%0.4%%.

!! **Valeurs non regroupées**

%%%
plt.bar(range(len(v)),v)
plt.show()
%%%

Un bâton par élément de %%v%%, numérotés de %%0%% à %%len(v)-1%%, de hauteur la valeur de l'élément.

L'argument facultatif %%width%% de %%plt.bar%% règle la largeur des bâtons.`,
    },
    {
      id: 'python-random-randint',
      ajoute: '2026-11-20',
      domaine: 'informatique',
      chapitre: 'Simulation d’expériences aléatoires : le cas discret',
      titre: 'Nombres au hasard : rd.random et rd.randint',
      motsCles: ['python', 'rd.random', 'rd.randint', 'loi uniforme', 'hasard', 'pile ou face', 'dé', 'urne', 'échantillon'],
      source: 'TP 5',
      corps: String.raw`!! **rd.random**

%%rd.random()%% : un réel au hasard dans $[0,1]$ (réalisation d'une variable de loi uniforme sur $[0,1]$).
%%rd.random()%% peut renvoyer %%0.9743443424770915%%.

%%rd.random() <= p%% : renvoie %%True%% avec probabilité $p$.

%%rd.random(n)%% : vecteur numpy de %%n%% réels au hasard, indépendants.
%%rd.random(3)%% peut renvoyer %%array([0.56730213, 0.30923107, 0.40699702])%%.

%%rd.random([n,m])%% : matrice numpy à %%n%% lignes et %%m%% colonnes de réels au hasard, indépendants.

Ne pas confondre %%rd.random%% (le nom de la fonction) et %%rd.random()%% (l'appel).

!! **rd.randint**

%%rd.randint(a,b+1)%% : un entier au hasard entre %%a%% et %%b%% inclus (loi uniforme sur $\ent{a}{b}$).
Attention au %%+1%% : %%rd.randint(a,b)%% s'arrête à %%b-1%%.
%%rd.randint(1,7)%% simule le lancer d'un dé à 6 faces.

%%rd.randint(a,b+1,n)%% : vecteur numpy de %%n%% entiers au hasard entre %%a%% et %%b%%, indépendants.
%%rd.randint(1,5,10)%% peut renvoyer %%array([3, 1, 4, 2, 4, 2, 2, 3, 3, 1])%%.

%%rd.randint(a,b+1,[n,m])%% : matrice numpy à %%n%% lignes et %%m%% colonnes d'entiers au hasard entre %%a%% et %%b%%.`,
    },
    {
      id: 'python-lois-usuelles-discretes',
      ajoute: '2026-11-20',
      domaine: 'informatique',
      chapitre: 'Simulation d’expériences aléatoires : le cas discret',
      titre: 'Simulation des lois usuelles discrètes',
      motsCles: ['python', 'rd.binomial', 'rd.randint', 'rd.geometric', 'rd.poisson', 'Bernoulli', 'binomiale', 'uniforme', 'géométrique', 'Poisson', 'échantillon'],
      source: 'TP 5',
      corps: String.raw`!! **Une réalisation, $N$ réalisations, une matrice**

Pour chaque loi : sans argument de taille, un nombre ; avec %%N%%, un vecteur numpy de %%N%% réalisations indépendantes ; avec %%[N,M]%%, une matrice numpy à %%N%% lignes et %%M%% colonnes.

!! **Bernoulli $\mathcal{B}(p)$**

%%rd.binomial(1,p)%%, %%rd.binomial(1,p,N)%%, %%rd.binomial(1,p,[N,M])%%
%%rd.binomial(1,0.5,10)%% peut renvoyer %%array([1, 1, 1, 0, 0, 1, 0, 0, 1, 0])%%.

!! **Binomiale $\mathcal{B}(n,p)$**

%%rd.binomial(n,p)%%, %%rd.binomial(n,p,N)%%, %%rd.binomial(n,p,[N,M])%%
%%rd.binomial(5,0.5,10)%% peut renvoyer %%array([1, 3, 3, 4, 2, 0, 2, 4, 1, 3])%%.

!! **Uniforme sur $\ent{a}{b}$**

%%rd.randint(a,b+1)%%, %%rd.randint(a,b+1,N)%%, %%rd.randint(a,b+1,[N,M])%%
%%rd.randint(1,5,10)%% donne des entiers entre %%1%% et %%4%%.

!! **Géométrique $\mathcal{G}(p)$**

%%rd.geometric(p)%%, %%rd.geometric(p,N)%%, %%rd.geometric(p,[N,M])%%
Valeurs entières à partir de %%1%% ; $p$ strictement entre $0$ et $1$.

!! **Poisson $\mathcal{P}(\alpha)$**

%%rd.poisson(alpha)%%, %%rd.poisson(alpha,N)%%, %%rd.poisson(alpha,[N,M])%%
Valeurs entières à partir de %%0%% ; %%alpha%% strictement positif.`,
    },
    {
      id: 'python-echantillon-monte-carlo',
      ajoute: '2026-11-20',
      domaine: 'informatique',
      chapitre: 'Simulation d’expériences aléatoires : le cas discret',
      titre: 'Échantillon et méthode de Monte-Carlo',
      motsCles: ['python', 'échantillon', 'Monte-Carlo', 'loi faible des grands nombres', 'moyenne empirique', 'estimer', 'espérance', 'probabilité', 'fréquence', 'np.mean', 'transfert'],
      source: 'TP 5',
      corps: String.raw`!! **$N$ réalisations indépendantes de $X$ (loi non usuelle)**

À partir d'une fonction %%simulX()%% qui simule une réalisation de $X$ :

%%%
def simulechX(N):
    return [simulX() for _ in range(N)]
%%%

Renvoie une liste de %%N%% réalisations indépendantes.

%%%
def simulechX(N):
    ech = np.zeros(N)
    for k in range(N):
        ech[k] = simulX()
    return ech
%%%

Renvoie un vecteur numpy de %%N%% réalisations indépendantes.

%%N*[simulX()]%% ne convient pas : une seule réalisation, recopiée %%N%% fois.

!! **Estimer une espérance**

%%np.mean(ech)%%, avec %%ech%% un échantillon de grande taille de $X$ : estimation de $E(X)$ (loi faible des grands nombres).
%%np.mean(rd.binomial(n,p,N))%% : estimation de $E(X)$ pour $X\hookrightarrow\mathcal{B}(n,p)$, proche de $np$.
%%np.mean(rd.random(1000))%% : proche de $\frac{1}{2}$.

!! **Estimer l'espérance d'une transformée**

%%np.mean(g(ech))%% : estimation de $E(g(X))$.
%%np.mean(rd.poisson(alpha,N)**k)%% : estimation du moment d'ordre $k$ de $X\hookrightarrow\mathcal{P}(\alpha)$.

!! **Estimer une probabilité**

%%np.mean(test)%% : fréquence de réalisation de l'événement, estimation de sa probabilité.
%%np.mean(rd.geometric(p,N) == k)%% : estimation de $P(X=k)$ pour $X\hookrightarrow\mathcal{G}(p)$.
%%L.count("blanche")/N%% : fréquence de %%"blanche"%% dans une liste %%L%% de %%N%% résultats.`,
    },
  ],
};
