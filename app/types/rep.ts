export type RepInfo = {
    content: [
        {
            members: [
                {
                    name: string;
                    partyName: string;
                    state: string;
                    terms: {
                        item: [
                            {
                                chamber: string;
                                endYear: number | null;
                                startYear: number;
                            }
                        ];
                    };
                    depiction: {
                        imageUrl: string;
                    };
                    district: number | null;
                    
                }
            ];
        }
    ];
};
